import Layout from "../../layout";
import { Row, Col, Card } from "antd";
import style from "./index.module.scss";
import { AgencyAPI, getAgencies } from "@/repositories/agency";
import { use, useEffect, useState } from "react";
import { getWarehouses, WarehouseAPI } from "@/repositories/warehouse";
import { getRecord, RecordAPI } from "@/repositories/record";

export default function Dashboard() {
  const [agencies, setAgencies] = useState<AgencyAPI[]>([]);
  const [warehouses, setWarehouses] = useState<WarehouseAPI[]>([]);
  const [records, setRecords] = useState<RecordAPI[]>([]);

  const fetchData = async () => {
    try {
      const [agencyData, warehouseData, recordData] = await Promise.all([
        getAgencies(),
        getWarehouses(),
        getRecord(),
      ]);
      setAgencies(agencyData);
      setWarehouses(warehouseData);
      setRecords(recordData);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchData();
  });

  return (
    <Layout>
      <div className={style.container}>
        <Row gutter={16}>
          <Col span={8}>
            <Card title="Cơ quan" variant="outlined">
              <h2>{agencies.length}</h2>
            </Card>
          </Col>
          <Col span={8}>
            <Card title="Kho" variant="outlined">
              <h2>{warehouses.length}</h2>
            </Card>
          </Col>
          <Col span={8}>
            <Card title="Hồ sơ" variant="outlined">
              <h2>{records.length}</h2>
            </Card>
          </Col>
        </Row>
      </div>
    </Layout>
  );
}
