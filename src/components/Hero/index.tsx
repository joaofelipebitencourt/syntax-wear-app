import Banner from "@/assets/images/banner.jpg";
import { Button } from "../Button";
import { Overlay } from "../Overlay";
import { useRouter } from "@tanstack/react-router";

export const Hero = () => {
    const router = useRouter();

  return (
    <div className="container">
      <section className="relative h-125 rounded-[20px] mb-10">
        <img
          src={Banner}
          alt="Homem sentado com os tênis da SyntaxWear"
          className="w-full h-full object-cover rounded-[20px]"
        />

        <Overlay
          title="Krypton One"
          subtitle="Transforme qualquer passo em presença"
          className="w-full bottom-0 justify-end px-6 md:px-24 pb-32 opacity-100 group-hover:opacity-100"
        >
          <Button variant="secondary" size="sm" onClick={() =>
                router.navigate({
                  to: "/products"
                })
              }>
            Ver modelos
          </Button>
          <Button>Comprar</Button>
        </Overlay>
      </section>
    </div>
  );
};
