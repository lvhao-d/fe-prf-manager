
export interface RecordAPI {
    ID: number;
    Name: string;
    WarehouseID: number;
    ArchiveAgencyID: number;
}   
export interface RecordPaginate{
    data: RecordAPI[],
    total: number,
    page: number,
    totalPages: number
}

const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/record`;

export const getRecord = async  (page: number =1) : Promise<RecordPaginate> =>{

    const response = await fetch(`${BASE_URL}?page=${page}`);
    if (!response.ok) throw new Error("Lấy danh sách hồ sơ thất bại");
    return response.json();
}


export const addRecord = async (name: string, archiveAgencyID: number,warehouseID: number) : Promise<RecordAPI> =>{
    const response = await fetch(BASE_URL, {    
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name,archiveAgencyID: archiveAgencyID.toString(), warehouseID: warehouseID.toString() }),
      });
      if (!response.ok) throw new Error("Thêm hồ sơ thất bại");
      return response.json();   
        
}



export const deleteRecord = async (id: number): Promise<void> => {
    const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Xóa hồ sơ thất bại");
  };


export const editRecord = async (id: number, name: string,archiveAgencyID: number, warehouseID: number ): Promise<RecordAPI> => {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name,  archiveAgencyID: archiveAgencyID.toString(),warehouseID: warehouseID.toString()}),
    });
    if (!response.ok) throw new Error("Sửa hồ sơ thất bại");
    return response.json();
  };

  export const transferRecord = async (id: number, name: string, warehouseID: number ): Promise<RecordAPI> => {
    const response = await fetch(`${BASE_URL}/${id}/chuyen-luu-tru`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, warehouseID: warehouseID.toString(), archiveAgencyID: "99"}),
    });
    if (!response.ok) throw new Error("Sửa hồ sơ thất bại");
    return response.json();
  };
  


export const search = async (params?: { archiveAgencyID?: number; warehouseID?: number }) => {
  const res = await fetch(`${BASE_URL}/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      archiveAgencyID: params?.archiveAgencyID?.toString(),
      warehouseID: params?.warehouseID?.toString(),
    }),
  });

  if (!res.ok) throw new Error("Lấy danh sách hồ sơ thất bại");
  return res.json();
};


export const UndoArchive = async (id: number) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/huy-luu-tru`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) throw new Error("Hủy lưu trữ thất bại");
    return res.json();


  } catch (error) {
    console.error(error);
  }
};