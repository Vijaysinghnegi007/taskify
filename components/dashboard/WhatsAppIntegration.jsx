import React from "react";
import { base44 } from "@/api/base44Client";
import { MessageCircle, Zap, CheckCircle, Bell } from "lucide-react";

export default function WhatsAppIntegration() {
  const whatsappURL = base44.agents.getWhatsAppConnectURL('task_manager');

  const features = [
    {
      icon: Bell,
      text: "Get priority reminders"
    },
    {
      icon: CheckCircle,
      text: "Track daily completions"
    },
    {
      icon: Zap,
      text: "Quick task updates"
    }
  ];

  return (
    <div className="neomorph rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="neomorph rounded-xl p-3" style={{ backgroundColor: "#25D366" + "20" }}>
          <MessageCircle className="w-6 h-6" style={{ color: "#25D366" }} />
        </div>
        <div>
          <h3 className="text-lg font-bold" style={{ color: "var(--text-color)" }}>
            WhatsApp Assistant
          </h3>
          <p className="text-sm" style={{ color: "var(--text-light-color)" }}>
            Manage tasks on the go
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <feature.icon className="w-4 h-4" style={{ color: "#25D366" }} />
            <span className="text-sm" style={{ color: "var(--text-light-color)" }}>
              {feature.text}
            </span>
          </div>
        ))}
      </div>

      <a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        className="neomorph neomorph-hover w-full px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
        style={{ backgroundColor: "#25D366" }}
      >
        <MessageCircle className="w-5 h-5 text-white" />
        <span className="text-white font-semibold">Connect WhatsApp</span>
      </a>

      <p className="text-xs text-center mt-3" style={{ color: "var(--text-light-color)" }}>
        Get instant access to your tasks via WhatsApp messages
      </p>
    </div>
  );
}