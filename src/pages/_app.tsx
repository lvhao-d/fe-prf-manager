import type { AppProps } from "next/app";
import "../pages/index.module.scss";
import { RecoilRoot } from "recoil";
import Layout from "../layout";
export default function App({ Component, pageProps }: AppProps) {
  return (
    <RecoilRoot>
      <Component {...pageProps} />;
    </RecoilRoot>
  );
}
