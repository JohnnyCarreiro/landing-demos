import {
  Footer,
  Nav,
  Preorder,
  Specs,
} from "@/features/halvane/components/sections";
import { Stage } from "@/features/halvane/components/stage";

export default function HalvanePage() {
  return (
    <main id="top">
      <Nav />
      <Stage />
      <Specs />
      <Preorder />
      <Footer />
    </main>
  );
}
