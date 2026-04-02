import { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Camera, Upload, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const workTypeLabels: Record<string, string> = {
  "sinf-ishi": "Sinf ishi",
  "uy-ishi": "Uy ishi",
  "nazorat-ishi": "Nazorat ishi",
  "mustaqil-ish": "Mustaqil ish",
  "loyiha-ishi": "Loyiha ishi",
  "yozuv-tekshiruvi": "Yozuv tekshiruvi",
};

const UploadAnswer = () => {
  const navigate = useNavigate();
  const { workType, subject, grade } = useParams();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!image) {
      toast.error("Iltimos, avval rasm yuklang!");
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("check-answer", {
        body: {
          image,
          subject: decodeURIComponent(subject || ""),
          workType: workTypeLabels[workType || ""] || workType,
          grade: parseInt(grade || "5"),
        },
      });
      if (error) throw error;
      navigate("/natija", {
        state: {
          result: data,
          subject: decodeURIComponent(subject || ""),
          workType: workTypeLabels[workType || ""] || workType,
          grade: parseInt(grade || "5"),
        },
      });
    } catch (err: any) {
      console.error(err);
      toast.error("Xatolik yuz berdi. Qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 animate-fade-in">
      <div className="max-w-md w-full mx-auto">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="mr-1" /> Orqaga
        </Button>
        <h2 className="text-2xl font-bold text-foreground mb-1">Javobni yuklang</h2>
        <p className="text-muted-foreground mb-6">
          {workTypeLabels[workType || ""]} · {decodeURIComponent(subject || "")} · {grade}-sinf
        </p>

        {image ? (
          <div className="relative mb-4 animate-scale-in">
            <img src={image} alt="Yuklangan javob" className="w-full rounded-xl border border-border" />
            <Button
              variant="outline"
              size="sm"
              className="absolute top-2 right-2"
              onClick={() => setImage(null)}
            >
              O'zgartirish
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 mb-6">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              ref={cameraRef}
              className="hidden"
              onChange={handleFile}
            />
            <Button
              variant="work"
              className="w-full py-6 rounded-xl gap-3"
              onClick={() => cameraRef.current?.click()}
            >
              <Camera size={24} />
              Kamerani ochish
            </Button>

            <input
              type="file"
              accept="image/*"
              ref={fileRef}
              className="hidden"
              onChange={handleFile}
            />
            <Button
              variant="outline"
              className="w-full py-6 rounded-xl gap-3"
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={24} />
              Galereyadan tanlash
            </Button>
          </div>
        )}

        {image && (
          <Button
            variant="hero"
            className="w-full py-5 rounded-xl text-lg"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} />
                AI tekshirmoqda...
              </>
            ) : (
              "Tekshirish"
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default UploadAnswer;
