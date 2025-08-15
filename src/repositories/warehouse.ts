export interface RecordItem {
  ID: number;
  Name: string;
  WarehouseID: number;
  ArchiveAgencyID: string;
}

export interface WarehouseAPI {
  ID: number;
  Name: string;
  AgencyID: number;
  Records: RecordItem[];
}

const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/warehouse`;

// GET danh sách kho
export const getWarehouses = async (): Promise<WarehouseAPI[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Lấy danh sách kho thất bại");
  return response.json();
};

// POST thêm kho mới
export const addWarehouse = async (name: string, agencyID: number): Promise<WarehouseAPI> => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, agencyID: agencyID.toString() }),
  });
  if (!response.ok) throw new Error("Thêm kho thất bại");
  return response.json();
};

// PUT sửa kho
export const editWarehouse = async (id: number, name: string, agencyID: number): Promise<WarehouseAPI> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, agencyID : agencyID.toString()}),
  });
  if (!response.ok) throw new Error("Sửa kho thất bại");
  return response.json();
};

// DELETE kho
export const deleteWarehouse = async (id: number): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Xóa kho thất bại");
};


