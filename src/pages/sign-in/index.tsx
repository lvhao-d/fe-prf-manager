"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Form, Input, Typography, Col, Row, Card } from "antd";
import { useSetRecoilState } from "recoil";
import { authState, User } from "@/states/authState";
import { signInAPI } from "@/repositories/userRepository";
export default function SignIn() {
  const router = useRouter();
  const setAuthState = useSetRecoilState(authState);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    try {
      const user: User = await signInAPI(username, password);
      setAuthState(user);
      router.push("/");
      localStorage.setItem("auth", JSON.stringify(user));
      console.log("Sign-in successful", user);
    } catch (error) {
      console.error("Sign-in error:", error);
    }
  };

  return (
    <div>
      <Row justify="center" align="middle" style={{ height: "100vh" }}>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card style={{ width: "100%" }}>
            <Typography.Title style={{ textAlign: "center" }} level={1}>
              Sign In
            </Typography.Title>
            <Form onFinish={handleSignIn}>
              <Form.Item
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                ]}
              >
                <Input
                  placeholder="Email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Form.Item>
              <Form.Item
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                ]}
              >
                <Input.Password
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Item>
              <Form.Item style={{ textAlign: "center" }}>
                <Button type="primary" htmlType="submit">
                  Sign In
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
