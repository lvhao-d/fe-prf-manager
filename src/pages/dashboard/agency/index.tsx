import { Button, Popconfirm, Space, Table, Modal, Input, message } from "antd";
import Layout from "../../../layout";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import style from "./index.module.scss";
import {
  getAgencies,
  addAgency,
  editAgency,
  deleteAgency,
  AgencyAPI,
} from "@/repositories/agency";

export default function Agency() {
  const [agencies, setAgencies] = useState<AgencyAPI[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [currentAgency, setCurrentAgency] = useState<AgencyAPI | null>(null);
  const [agencyName, setAgencyName] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getAgencies();
      setAgencies(data);
    } catch (error) {
      console.error(error);
      message.error("Lấy danh sách cơ quan thất bại");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setModalMode("add");
    setAgencyName("");
    setModalVisible(true);
  };

  const openEditModal = (agency: AgencyAPI) => {
    setModalMode("edit");
    setCurrentAgency(agency);
    setAgencyName(agency.Name);
    setModalVisible(true);
  };

  const handleOk = async () => {
    if (!agencyName.trim()) {
      message.warning("Tên cơ quan không được để trống");
      return;
    }
    try {
      if (modalMode === "add") {
        await addAgency(agencyName.trim());
        message.success("Thêm cơ quan thành công");
      } else if (modalMode === "edit" && currentAgency) {
        await editAgency(currentAgency.ID, agencyName.trim());
        message.success("Sửa cơ quan thành công");
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      console.error(error);
      message.error(`${modalMode === "add" ? "Thêm" : "Sửa"} cơ quan thất bại`);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAgency(id);
      message.success("Xóa cơ quan thành công");
      fetchData();
    } catch (error) {
      console.error(error);
      message.error("Xóa cơ quan thất bại");
    }
  };

  const columns = [
    { title: "ID cơ quan", dataIndex: "ID", key: "ID" },
    { title: "Tên cơ quan", dataIndex: "Name", key: "Name" },
    {
      title: "Hành động",
      key: "action",
      render: (_: unknown, agency: AgencyAPI) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => openEditModal(agency)}
          />
          <Popconfirm
            title="Xóa cơ quan?"
            onConfirm={() => handleDelete(agency.ID)}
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
        <div className={style.title}>
          <h2>Danh sách cơ quan</h2>
          <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
            Thêm cơ quan
          </Button>
        </div>

        <Table
          dataSource={agencies}
          rowKey="ID"
          columns={columns}
          loading={loading}
          pagination={false}
        />

        <Modal
          title={modalMode === "add" ? "Thêm cơ quan" : "Sửa cơ quan"}
          open={modalVisible}
          onOk={handleOk}
          onCancel={() => setModalVisible(false)}
          okText={modalMode === "add" ? "Thêm" : "Lưu"}
          cancelText="Hủy"
        >
          <Input
            placeholder="Nhập tên cơ quan"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
          />
        </Modal>
      </div>
    </Layout>
  );
}
