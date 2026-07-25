import { supabase } from "../config/supabase.js";

export const getHistory = async (req, res) => {
  const { data, error } = await supabase
    .from("scan_history")
    .select("*")
    .order("created_at", { ascending: false });

  if (error)
    return res.status(500).json(error);

  res.json(data);
};