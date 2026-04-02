import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const allSubjects = [
  "Matematika",
  "Ona tili",
  "Adabiyot",
  "Fizika",
  "Kimyo",
  "Biologiya",
  "Tarix",
  "Geografiya",
  "Informatika",
  "Ingliz tili",
];

const writingSubjects = ["Ona tili", "Adabiyot", "Ingliz tili"];

const workTypeLabels: Record<string, string> = {
  "sinf-ishi": "Sinf ishi",
  "uy-ishi": "Uy ishi",
  "nazorat-ishi": "Nazorat ishi",
  "mustaqil-ish": "Mustaqil ish",
  "loyiha-ishi": "Loyiha ishi",
  "yozuv-tekshiruvi": "Yozuv tekshiruvi",
};

const SubjectSelect = () => {
  const navigate = useNavigate();
  const { workType } = useParams();

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 animate-fade-in">
      <div className="max-w-md w-full mx-auto">
        <Button variant="ghost" size="sm" onClick={() => navigate("/ish-turi")} className="mb-4">
          <ArrowLeft className="mr-1" /> Orqaga
        </Button>
        <h2 className="text-2xl font-bold text-foreground mb-1">Fanni tanlang</h2>
        <p className="text-muted-foreground mb-6">
          {workTypeLabels[workType || ""] || ""} uchun fan
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(workType === "yozuv-tekshiruvi" ? writingSubjects : allSubjects).map((sub, i) => (
            <Button
              key={sub}
              variant="subject"
              className="py-4 rounded-xl animate-scale-in"
              style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
              onClick={() => navigate(`/sinf-tanlash/${workType}/${encodeURIComponent(sub)}`)}
            >
              {sub}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectSelect;
