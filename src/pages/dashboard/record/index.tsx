import {
  Button,
  Input,
  message,
  Modal,
  Pagination,
  Popconfirm,
  Select,
  Space,
  Table,
} from "antd";
import Layout from "../../../layout";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import style from "./index.module.scss";
import {
  addRecord,
  deleteRecord,
  editRecord,
  getRecord,
  RecordAPI,
  search,
  transferRecord,
  UndoArchive,
} from "../../../repositories/record";
import { AgencyAPI, getAgencies } from "@/repositories/agency";
import { getWarehouses, WarehouseAPI } from "@/repositories/warehouse";
export default function Record() {
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [record, setRecord] = useState<RecordAPI[]>([]);
  const [agencies, setAgencies] = useState<AgencyAPI[]>([]);
  const [warehouses, setWarehouses] = useState<WarehouseAPI[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleTransfer, setModalVisibleTransfer] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit" | "transfer">(
    "add"
  );
  const [currentRecord, setCurrentRecord] = useState<RecordAPI | null>(null);
  const [selectedAgencyID, setSelectedAgencyID] = useState<number | null>(null);
  const [selectedWarehouseID, setSelectedWarehouseID] = useState<number | null>(
    null
  );
  const [filterAgencyID, setFilterAgencyID] = useState<number | null>(null);
  const [filterWarehouseID, setFilterWarehouseID] = useState<number | null>(
    null
  );
  const [recordName, setRecordName] = useState("");

  const openAddModal = () => {
    setModalMode("add");
    setModalVisible(true);
    setSelectedAgencyID(null);
    setSelectedWarehouseID(null);
    setRecordName("");
  };
  const openEditModal = (record: RecordAPI) => {
    setModalMode("edit");
    setSelectedWarehouseID(record.WarehouseID);
    setSelectedAgencyID(record.ArchiveAgencyID);
    setRecordName(record.Name);
    setModalVisible(true);
    setCurrentRecord(record);
  };
  const openTransferModal = (record: RecordAPI) => {
    setModalMode("transfer");
    setSelectedWarehouseID(record.WarehouseID);
    setSelectedAgencyID(99);
    setRecordName(record.Name);
    setModalVisibleTransfer(true);
    setCurrentRecord(record);
  };

  const handleSearch = async () => {
    try {
      setLoading(true);

      const records = await search({
        archiveAgencyID: filterAgencyID || undefined,
        warehouseID: filterWarehouseID || undefined,
      });

      setRecord(records);
    } catch (error) {
      console.error(error);
      message.error("Tìm kiếm hồ sơ thất bại");
    } finally {
      setLoading(false);
    }
  };
  const fetchData = async () => {
    setLoading(true);
    try {
      const [recordData, agencyData, warehouseData] = await Promise.all([
        getRecord(page),
        getAgencies(),
        getWarehouses(),
      ]);
      setRecord(recordData.data);
      console.log(recordData);
      setAgencies(agencyData);
      setTotal(recordData.total);
      console.log("agencyData", agencyData);
      setWarehouses(warehouseData);
      console.log(warehouseData);
    } catch (error) {
      console.error(error);
      message.error("Lấy danh sách cơ quan thất bại");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, [page]);

  const handleOk = async () => {
    if (!recordName.trim() || !selectedAgencyID || !selectedWarehouseID) {
      message.warning("Tên hồ sơ, cơ quan và kho không được để trống");
      return;
    }
    try {
      console.log(
        "recordName",
        recordName,
        "selectedAgencyID",
        selectedAgencyID,
        "selectedWarehouseID",
        selectedWarehouseID
      );
      if (modalMode === "add") {
        await addRecord(
          recordName.trim(),
          selectedAgencyID,
          selectedWarehouseID
        );
        message.success("Thêm hồ sơ thành công");
      } else if (modalMode === "edit" && currentRecord) {
        await editRecord(
          currentRecord.ID,
          recordName.trim(),
          selectedAgencyID,
          selectedWarehouseID
        );
        message.success("Sửa hồ sơ thành công");
      }
      setModalVisible(false);
      setCurrentRecord(null); // reset
      fetchData();
    } catch (error) {
      console.error(error);
      message.error(`${modalMode === "add" ? "Thêm" : "Sửa"} hồ sơ thất bại`);
    }
  };

  const handleOkTransfer = async () => {
    if (!selectedWarehouseID) {
      message.warning("kho không được bỏ trống");
      return;
    }
    try {
      if (modalMode === "transfer" && currentRecord) {
        await transferRecord(
          currentRecord.ID,
          recordName.trim(),

          selectedWarehouseID
        );
        message.success("Sửa hồ sơ thành công");
      }
      setModalVisibleTransfer(false);
      setCurrentRecord(null); // reset
      fetchData();
    } catch (error) {
      console.error(error);
      message.error(`chuyển lưu trữ hồ sơ thất bại`);
    }
  };
  const handleUndo = async (id: number) => {
    try {
      await UndoArchive(id);
      message.success("Hủy lưu trữ thành công");
      fetchData();
    } catch (error) {
      console.error(error);
      message.error("Hủy lưu trữ hồ sơ thất bại");
    }
  };
  const handleDelete = async (id: number) => {
    try {
      await deleteRecord(id);
      message.success("Xóa hồ sơ thông");
      fetchData();
    } catch (error) {
      console.error(error);
      message.error("Xóa hồ sơ thất bại");
    }
  };

  const collumns = [
    { title: "ID", dataIndex: "ID", key: "ID" },
    { title: "Tên hồ sơ", dataIndex: "Name", key: "Name" },

    {
      title: "Cơ quan ",
      dataIndex: "ArchiveAgencyID",
      key: "ArchiveAgencyID",
      render: (agencyID: number) =>
        agencies.find((a) => a.ID === agencyID)?.Name || "-",
    },
    {
      title: "Kho",
      dataIndex: "WarehouseID",
      key: "WarehouseID",
      render: (warehouseID: number) =>
        warehouses.find((w) => w.ID === warehouseID)?.Name || "-",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: unknown, record: RecordAPI) => (
        <Space size="middle">
          <Button
            icon={<EditOutlined />}
            disabled={record.ArchiveAgencyID === 99}
            onClick={() => openEditModal(record)}
          />

          <Popconfirm
            title="Xóa hồ sơ?"
            onConfirm={() => handleDelete(record.ID)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
    {
      title: "Chuyển lưu trữ",
      key: "transfer",
      render: (_: unknown, record: RecordAPI) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => openTransferModal(record)}
            disabled={record.ArchiveAgencyID === 99}
          >
            Chuyển lưu trữ
          </Button>
        </Space>
      ),
    },
    {
      title: "",
      key: "undo",
      render: (_: unknown, record: RecordAPI) =>
        record.ArchiveAgencyID === 99 ? (
          <Button danger onClick={() => handleUndo(record.ID)}>
            Hủy lưu trữ
          </Button>
        ) : null,
    },
  ];
  return (
    <Layout>
      <div className={style.containerRecord}>
        <div className={style.header}>
          <div>
            {" "}
            <h1>Danh sách hồ sơ</h1>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={openAddModal}
            >
              Thêm hồ sơ
            </Button>
          </div>
          <div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
              <Select
                style={{ width: 200 }}
                placeholder="Chọn cơ quan"
                value={filterAgencyID}
                allowClear
                onChange={(value) => {
                  setFilterAgencyID(value);
                  setFilterWarehouseID(null);
                }}
              >
                {agencies.map((agency) => (
                  <Select.Option key={agency.ID} value={agency.ID}>
                    {agency.Name}
                  </Select.Option>
                ))}
              </Select>
              <Select
                style={{ width: 200 }}
                placeholder="Chọn kho"
                allowClear
                value={filterWarehouseID || undefined}
                onChange={(value) => setFilterWarehouseID(value)}
                disabled={!filterAgencyID}
              >
                {filterAgencyID &&
                  agencies
                    .find((a) => a.ID === Number(filterAgencyID))
                    ?.Warehouses.map((warehouse) => (
                      <Select.Option key={warehouse.ID} value={warehouse.ID}>
                        {warehouse.Name}
                      </Select.Option>
                    ))}
              </Select>

              <Button type="primary" onClick={handleSearch}>
                Tìm kiếm
              </Button>
            </div>
          </div>
        </div>

        <Modal
          title="Chuyển lưu trữ"
          open={modalVisibleTransfer}
          onOk={handleOkTransfer}
          onCancel={() => setModalVisibleTransfer(false)}
          okText="Chuyển lưu trữ"
        >
          <Select
            style={{ width: "50%" }}
            placeholder="Chọn kho"
            onChange={(value) => setSelectedWarehouseID(value)}
            disabled={!selectedAgencyID}
          >
            {selectedAgencyID &&
              agencies
                .find((a) => a.ID === Number(selectedAgencyID))
                ?.Warehouses.map((warehouse) => (
                  <Select.Option key={warehouse.ID} value={warehouse.ID}>
                    {warehouse.Name}
                  </Select.Option>
                ))}
          </Select>
        </Modal>

        <Modal
          title={modalMode === "add" ? "Thêm hồ sơ" : "Sửa hồ sơ"}
          open={modalVisible}
          onOk={handleOk}
          onCancel={() => setModalVisible(false)}
          okText={modalMode === "add" ? "Thêm" : "Lưu"}
          cancelText="Hủy"
        >
          <Input
            placeholder="Nhập tên hồ sơ"
            value={recordName}
            onChange={(e) => setRecordName(e.target.value)}
          />
          <Select
            style={{ width: "50%" }}
            placeholder="Chọn cơ quan"
            value={selectedAgencyID}
            onChange={(value) => {
              setSelectedAgencyID(value);
              setSelectedWarehouseID(null);
            }}
          >
            {agencies
              .filter((a) => a.ID !== 99)
              .map((agency) => (
                <Select.Option key={agency.ID} value={agency.ID}>
                  {agency.Name}
                </Select.Option>
              ))}
          </Select>
          <Select
            style={{ width: "50%" }}
            placeholder="Chọn kho"
            value={selectedWarehouseID || undefined}
            onChange={(value) => setSelectedWarehouseID(value)}
            disabled={!selectedAgencyID}
          >
            {selectedAgencyID &&
              agencies
                .find((a) => a.ID === Number(selectedAgencyID))
                ?.Warehouses.map((warehouse) => (
                  <Select.Option key={warehouse.ID} value={warehouse.ID}>
                    {warehouse.Name}
                  </Select.Option>
                ))}
          </Select>
        </Modal>

        <Table
          dataSource={record}
          columns={collumns}
          key={"ID"}
          pagination={false}
        ></Table>
        <Pagination
          current={page}
          pageSize={5}
          total={total}
          onChange={(page) => setPage(page)}
        />
      </div>
    </Layout>
  );
}
