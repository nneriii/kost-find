import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-api-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      status: 200,
      headers: corsHeaders,
    });
  }

  if (req.method !== "POST") {
    return jsonResponse(
      { error: "Method tidak diizinkan." },
      405
    );
  }

  try {
    const authHeader = req.headers.get("Authorization");
    const accessToken = authHeader?.replace(/^Bearer\s+/i, "");

    if (!accessToken) {
      return jsonResponse(
        { error: "Autentikasi diperlukan." },
        401
      );
    }

    const secretKeys = JSON.parse(
      Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"
    );

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = secretKeys.default;

    if (!supabaseUrl || !serviceKey) {
      throw new Error("Konfigurasi Supabase belum tersedia.");
    }

    const supabase = createClient(
      supabaseUrl,
      serviceKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    // Validasi sesi admin
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(accessToken);

    if (authError || !user) {
      return jsonResponse(
        { error: "Sesi login tidak valid." },
        401
      );
    }

    // Validasi role admin
    const { data: profile, error: profileError } =
      await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (profileError || profile?.role !== "admin") {
      return jsonResponse(
        { error: "Akses hanya untuk admin." },
        403
      );
    }

    const body = await req.json();

    const transactionId = String(
      body.transaction_id || ""
    ).trim();

    const status = String(
      body.status || ""
    ).trim().toUpperCase();

    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(transactionId)) {
      return jsonResponse(
        { error: "ID transaksi tidak valid." },
        400
      );
    }

    if (!["VERIFIED", "REJECTED"].includes(status)) {
      return jsonResponse(
        { error: "Status pembayaran tidak valid." },
        400
      );
    }

    // Update status pembayaran
    const { data, error } = await supabase
      .from("survey_transactions")
      .update({
        verification_status: status,
      })
      .eq("id", transactionId)
      .select(
        "id, transaction_code, verification_status"
      )
      .single();

    if (error) {
      console.error("Database update error:", error);
      throw error;
    }

    return jsonResponse({
      success: true,
      message:
        status === "VERIFIED"
          ? "Pembayaran berhasil diverifikasi."
          : "Pembayaran berhasil ditolak.",
      transaction: data,
    });
  } catch (error) {
    console.error("Verify payment error:", error);

    return jsonResponse(
      { error: "Gagal memperbarui status pembayaran." },
      500
    );
  }
});