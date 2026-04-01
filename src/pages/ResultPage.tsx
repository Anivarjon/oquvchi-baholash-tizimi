import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Send, MessageSquare, CheckCircle2, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const ResultPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { result, subject, workType } = location.state || {};
  const [showParentForm, setShowParentForm] = useState(false);
  const [parentUsername, setParentUsername] = useState("");
  const [sending, setSending] = useState(false);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Natija topilmadi</p>
          <Button variant="hero" onClick={() => navigate("/")}>Bosh sahifaga</Button>
        </div>
      </div>
    );
  }

  const handleSendToParent = async () => {
    if (!parentUsername.trim()) {
      toast.error("Iltimos, ota-ona Telegram username kiriting!");
      return;
    }
    setSending(true);
    try {
      const message = `📚 *${workType} - ${subject}*\n\n` +
        `📊 Baho: *${result.grade}*\n\n` +
        `✅ To'g'ri javoblar: ${result.correct || "-"}\n` +
        `❌ Xatolar: ${result.errors || "-"}\n\n` +
        `💡 Tavsiyalar:\n${result.recommendations || "-"}\n\n` +
        `📝 Kamchiliklar:\n${result.weaknesses || "-"}`;

      const { error } = await supabase.functions.invoke("send-telegram", {
        body: { username: parentUsername.trim(), message },
      });
      if (error) throw error;
      toast.success("Natija ota-onaga yuborildi!");
      setShowParentForm(false);
    } catch (err: any) {
      console.error(err);
      toast.error("Xatolik yuz berdi. Telegram username to'g'riligini tekshiring.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 animate-fade-in">
      <div className="max-w-md w-full mx-auto">
        <Button variant="ghost" size="sm" onClick={() => navigate("/ish-turi")} className="mb-4">
          <ArrowLeft className="mr-1" /> Yangi tekshiruv
        </Button>

        <div className="bg-card rounded-2xl p-6 card-shadow mb-4 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center">
              <CheckCircle2 className="text-primary-foreground" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Natija</h2>
              <p className="text-sm text-muted-foreground">{workType} · {subject}</p>
            </div>
          </div>

          <div className="text-center py-4 mb-4 rounded-xl bg-muted">
            <p className="text-sm text-muted-foreground mb-1">Baho</p>
            <p className="text-5xl font-extrabold text-primary">{result.grade}</p>
          </div>

          {result.correct && (
            <div className="flex items-start gap-2 mb-3">
              <CheckCircle2 className="text-success mt-0.5 shrink-0" size={18} />
              <div>
                <p className="font-medium text-sm">To'g'ri javoblar</p>
                <p className="text-sm text-muted-foreground">{result.correct}</p>
              </div>
            </div>
          )}

          {result.errors && (
            <div className="flex items-start gap-2 mb-3">
              <AlertTriangle className="text-destructive mt-0.5 shrink-0" size={18} />
              <div>
                <p className="font-medium text-sm">Xatolar</p>
                <p className="text-sm text-muted-foreground">{result.errors}</p>
              </div>
            </div>
          )}

          {result.recommendations && (
            <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
              <p className="font-medium text-sm mb-1">💡 Tavsiyalar</p>
              <p className="text-sm text-muted-foreground">{result.recommendations}</p>
            </div>
          )}

          {result.weaknesses && (
            <div className="mt-3 p-3 rounded-lg bg-accent/20 border border-accent/30">
              <p className="font-medium text-sm mb-1">📝 Kamchiliklar</p>
              <p className="text-sm text-muted-foreground">{result.weaknesses}</p>
            </div>
          )}
        </div>

        {!showParentForm ? (
          <div className="flex flex-col gap-3">
            <Button
              variant="hero"
              className="w-full py-5 rounded-xl"
              onClick={() => setShowParentForm(true)}
            >
              <MessageSquare className="mr-2" size={20} />
              Ota-onaga natijani yuborish
            </Button>
            <Button
              variant="outline"
              className="w-full py-4 rounded-xl"
              onClick={() => navigate("/ish-turi")}
            >
              Yangi tekshiruv
            </Button>
          </div>
        ) : (
          <div className="bg-card rounded-2xl p-5 card-shadow animate-slide-up">
            <p className="font-medium mb-3">Ota-ona Telegram username kiriting</p>
            <p className="text-sm text-muted-foreground mb-3">
              @ belgisi bilan yoki belgisiz kiriting
            </p>
            <Input
              placeholder="@username"
              value={parentUsername}
              onChange={(e) => setParentUsername(e.target.value)}
              className="mb-3 rounded-lg"
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowParentForm(false)}
              >
                Bekor qilish
              </Button>
              <Button
                variant="hero"
                className="flex-1"
                onClick={handleSendToParent}
                disabled={sending}
              >
                <Send className="mr-1" size={16} />
                {sending ? "Yuborilmoqda..." : "Yuborish"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultPage;
