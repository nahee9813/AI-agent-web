export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(200).json({ products: [] });
  }

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=id,name,category,brand,stars,annual_cost&order=stars.desc,annual_cost.asc`,
      {
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );
    if (!response.ok) {
      return res.status(200).json({ products: [] });
    }
    const rows = await response.json();
    const products = Array.isArray(rows)
      ? rows.map((r) => ({
          id: r.id,
          name: r.name,
          category: r.category,
          brand: r.brand,
          stars: r.stars,
          annualCost: r.annual_cost
        }))
      : [];
    return res.status(200).json({ products });
  } catch (err) {
    console.error("[/api/products error]", err.message);
    return res.status(200).json({ products: [] });
  }
}
