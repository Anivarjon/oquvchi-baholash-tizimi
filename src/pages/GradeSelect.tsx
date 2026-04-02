import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const grades = Array.from({ length: 11 }, (_, i) => ({
  id: i + 1,
  label: `${i + 1}-sinf`,
  age: i + 7,
}));

const workTypeLabels: Record<string, string> = {
  "sinf-ishi": "Sinf ishi",
  "uy-ishi": "Uy ishi",
  "nazorat-ishi": "Nazorat ishi",
  "mustaqil-ish": "Mustaqil ish",
  "loyiha-ishi": "Loyiha ishi",
  "yozuv-tekshiruvi": "Yozuv tekshiruvi",
};

const GradeSelect = () => {
  const navigate = useNavigate();
  const { workType, subject } = useParams();

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 animate-fade-in">
      <div className="max-w-md w-full mx-auto">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="mr-1" /> Orqaga
        </Button>
        <h2 className="text-2xl font-bold text-foreground mb-1">Sinfni tanlang</h2>
        <p className="text-muted-foreground mb-6">
          {workTypeLabels[workType || ""]} · {decodeURIComponent(subject || "")}
        </p>
        <div className="grid grid-cols-3 gap-3">
          {grades.map((g, i) => (
            <Button
              key={g.id}
              variant="subject"
              className="py-4 rounded-xl animate-scale-in"
              style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
              onClick={() => navigate(`/yuklash/${workType}/${subject}/${g.id}`)}
            >
              {g.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GradeSelect;
