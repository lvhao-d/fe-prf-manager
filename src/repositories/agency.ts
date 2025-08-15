import { WarehouseAPI } from "./warehouse";

export interface AgencyAPI {
  ID: number;
  Name: string;
  Warehouses: WarehouseAPI[];
}

const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/agency`;

// GET danh sách cơ quan
export const getAgencies = async (): Promise<AgencyAPI[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Lấy danh sách cơ quan thất bại");
  return response.json();
};

// POST thêm cơ quan
export const addAgency = async (name: string): Promise<AgencyAPI> => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error("Thêm cơ quan thất bại");
  return response.json();
};

// PUT sửa cơ quan
export const editAgency = async (id: number, name: string): Promise<AgencyAPI> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error("Sửa cơ quan thất bại");
  return response.json();
};

// DELETE cơ quan
export const deleteAgency = async (id: number): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Xóa cơ quan thất bại");
};
