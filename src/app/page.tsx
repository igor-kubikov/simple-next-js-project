import Image from "next/image";
import bicycleDriver from "./assets/1.png";

export default function Home() {
  return (
    <div>
      
      <h1>Главная страница</h1>

      <p>
        На этой странице используется SSG
      </p>
        
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
      </p>
        
      <Image
        src={bicycleDriver}
        alt="A bicycle driver"
        width={260}
      />

    </div>
  );
}
