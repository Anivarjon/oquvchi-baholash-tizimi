import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Home, ClipboardCheck, UserCheck, FolderKanban, ArrowLeft } from "lucide-react";

const workTypes = [
  { id: "sinf-ishi", label: "Sinf ishi", icon: BookOpen },
  { id: "uy-ishi", label: "Uy ishi", icon: Home },
  { id: "nazorat-ishi", label: "Nazorat ishi", icon: ClipboardCheck },
  { id: "mustaqil-ish", label: "Mustaqil ish", icon: UserCheck },
  { id: "loyiha-ishi", label: "Loyiha ishi", icon: FolderKanban },
];

const WorkTypeSelect = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 animate-fade-in">
      <div className="max-w-md w-full mx-auto">
        <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="mb-4">
          <ArrowLeft className="mr-1" /> Orqaga
        </Button>
        <h2 className="text-2xl font-bold text-foreground mb-2">Ish turini tanlang</h2>
        <p className="text-muted-foreground mb-6">Qaysi turdagi ishni tekshirmoqchisiz?</p>
        <div className="flex flex-col gap-3">
          {workTypes.map((wt, i) => {
            const Icon = wt.icon;
            return (
              <Button
                key={wt.id}
                variant="work"
                className="w-full py-5 px-5 rounded-xl justify-start gap-4 animate-slide-up"
                style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                onClick={() => navigate(`/fan-tanlash/${wt.id}`)}
              >
                <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center">
                  <Icon className="text-primary-foreground" size={20} />
                </div>
                <span className="text-lg">{wt.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkTypeSelect;
