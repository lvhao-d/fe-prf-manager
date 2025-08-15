import {
  Button,
  Popconfirm,
  Space,
  Table,
  Modal,
  Input,
  Select,
  message,
} from "antd";
import Layout from "../../../layout";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import style from "./index.module.scss";
import {
  getWarehouses,
  addWarehouse,
  editWarehouse,
  deleteWarehouse,
  WarehouseAPI,
} from "../../../repositories/warehouse";
import { getAgencies, AgencyAPI } from "../../../repositories/agency";

export default function Warehouse() {
  const [warehouses, setWarehouses] = useState<WarehouseAPI[]>([]);
  const [agencies, setAgencies] = useState<AgencyAPI[]>([]);
  const [loading, setLoading] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [currentWarehouse, setCurrentWarehouse] = useState<WarehouseAPI | null>(
    null
  );
  const [warehouseName, setWarehouseName] = useState("");
  const [selectedAgencyID, setSelectedAgencyID] = useState<number | null>(null);
  const [filterAgencyID, setFilterAgencyID] = useState<number | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [warehouseData, agencyData] = await Promise.all([
        getWarehouses(),
        getAgencies(),
      ]);
      setWarehouses(warehouseData);
      setAgencies(agencyData);
    } catch (error) {
      console.error(error);
      message.error("Lấy dữ liệu thất bại");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setModalMode("add");
    setWarehouseName("");
    setSelectedAgencyID(null);
    setModalVisible(true);
  };

  const openEditModal = (warehouse: WarehouseAPI) => {
    setModalMode("edit");
    setCurrentWarehouse(warehouse);
    setWarehouseName(warehouse.Name);
    setSelectedAgencyID(warehouse.AgencyID);
    setModalVisible(true);
  };

  const handleOk = async () => {
    if (!warehouseName.trim() || !selectedAgencyID) {
      message.warning("Tên kho và cơ quan không được để trống");
      return;
    }
    try {
      if (modalMode === "add") {
        await addWarehouse(warehouseName.trim(), selectedAgencyID);
        message.success("Thêm kho thành công");
      } else if (modalMode === "edit" && currentWarehouse) {
        await editWarehouse(
          currentWarehouse.ID,
          warehouseName.trim(),
          selectedAgencyID
        );
        message.success("Sửa kho thành công");
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      console.error(error);
      message.error(`${modalMode === "add" ? "Thêm" : "Sửa"} kho thất bại`);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteWarehouse(id);
      message.success("Xóa kho thành công");
      fetchData();
    } catch (error) {
      console.error(error);
      message.error("Xóa kho thất bại");
    }
  };

  const filteredWarehouses = filterAgencyID
    ? warehouses.filter((w) => w.AgencyID === filterAgencyID)
    : warehouses;

  const columns = [
    { title: "ID kho", dataIndex: "ID", key: "ID" },
    { title: "Tên kho", dataIndex: "Name", key: "Name" },
    {
      title: "Cơ quan",
      dataIndex: "AgencyID",
      key: "AgencyID",
      render: (agencyID: number) =>
        agencies.find((a) => a.ID === agencyID)?.Name || "-",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: unknown, record: WarehouseAPI) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => openEditModal(record)}
          />
          <Popconfirm
            title="Xóa kho?"
            onConfirm={() => handleDelete(record.ID)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Layout>
      <div className={style.containerAgency}>
        <div className={style.header}>
          <div className={style.title}>
            <h2>Danh sách kho</h2>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={openAddModal}
            >
              Thêm kho
            </Button>
          </div>

          {/* Filter theo cơ quan */}
          <div style={{ margin: "12px 0" }}>
            <Select
              placeholder="Lọc theo cơ quan"
              value={filterAgencyID || undefined}
              onChange={(value) => setFilterAgencyID(value)}
              allowClear
              style={{ width: 200 }}
            >
              {agencies.map((a) => (
                <Select.Option key={a.ID} value={a.ID}>
                  {a.Name}
                </Select.Option>
              ))}
            </Select>
          </div>
        </div>
        <Table
          dataSource={filteredWarehouses}
          rowKey="ID"
          columns={columns}
          loading={loading}
          pagination={false}
        />

        <Modal
          title={modalMode === "add" ? "Thêm kho" : "Sửa kho"}
          open={modalVisible}
          onOk={handleOk}
          onCancel={() => setModalVisible(false)}
          okText={modalMode === "add" ? "Thêm" : "Lưu"}
          cancelText="Hủy"
        >
          <Input
            placeholder="Nhập tên kho"
            value={warehouseName}
            onChange={(e) => setWarehouseName(e.target.value)}
            style={{ marginBottom: 12 }}
          />
          <Select
            placeholder="Chọn cơ quan"
            value={selectedAgencyID || undefined}
            onChange={(value) => setSelectedAgencyID(value)}
            style={{ width: "100%" }}
          >
            {agencies.map((a) => (
              <Select.Option key={a.ID} value={a.ID}>
                {a.Name}
              </Select.Option>
            ))}
          </Select>
        </Modal>
      </div>
    </Layout>
  );
}
