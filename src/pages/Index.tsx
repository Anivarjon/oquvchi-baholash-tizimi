import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 animate-fade-in">
      <div className="flex flex-col items-center gap-8 max-w-md w-full text-center">
        <img src={logo} alt="Ustoz Yordamchi logosi" width={160} height={160} className="animate-scale-in" />
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">Ustoz Yordamchi</h1>
          <p className="text-muted-foreground text-base">
            O'qituvchi ishini osonlashtiruvchi zamonaviy platforma
          </p>
        </div>
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button
            variant="hero"
            size="lg"
            className="w-full py-6 rounded-xl text-xl"
            onClick={() => navigate("/ish-turi")}
          >
            Boshlash
          </Button>
          <Button
            variant="work"
            size="lg"
            className="w-full py-5 rounded-xl text-lg gap-2"
            onClick={() => navigate("/fan-tanlash/yozuv-tekshiruvi")}
          >
            ✍️ Yozuv tekshiruvi
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
