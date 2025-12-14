import { useState } from "react";
import Styles from "./sejaVoluntario.module.scss";

export default function VolunteerPage() {

    // estado do formulário (controlado)
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });

    const [isSending, setIsSending] = useState(false);
    
      // seu número no formato que desejar (apenas números) — troque pelo seu real
  const targetPhone = "554799327137"; // ex: 55 + DDD + número

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  }

  // utilitário: abre o WhatsApp com a mensagem montada
  function sendToWhatsApp(phone, data) {
    const cleanPhone = phone.toString().replace(/\D/g, "");
    const whatsappMessage =
      " Nova mensagem para inscrição de Voluntariado:\n\n" +
      ` Meu Nome: ${data.nome || "-"}\n\n` +
      ` Mensagem: ${data.mensagem || "-"}\n\n` +
      ` Email: ${data.email || "-"}\n` +
      (data.telefone ? `Telefone: ${data.telefone}\n` : "");

    const encoded = encodeURIComponent(whatsappMessage);
    const url = `https://wa.me/${cleanPhone}?text=${encoded}`;

    // abre em nova aba
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleFormSubmit(e) {
    e.preventDefault();

    // validações simples
    if (!formData.nome || !formData.email || !formData.telefone) {
      alert("Por favor preencha Nome, Email e Telefone.");
      return;
    }

    setIsSending(true);

    // pequena espera pra dar feedback de envio (opcional)
    await new Promise((res) => setTimeout(res, 700));

    // abre o WhatsApp com a mensagem já preenchida
    sendToWhatsApp(targetPhone, formData);

    // reset do formulário (se quiser manter os dados, remova esse bloco)
    setFormData({
      nome: "",
      email: "",
      telefone: "",
      mensagem: "",
    });

    setIsSending(false);
  }

  return <main>
     <section className={Styles.voluntario}>
            <h2 className={Styles.voluntario__title}>Seja Voluntário</h2>
            <p className={Styles.voluntario_text}>
              Transformar vidas através do acesso universal a saúde de qualidade
            </p>
    
            <div className={Styles.voluntario_cards}>
              <article className={Styles.voluntario_card}>
                <h3>Impacto Direto</h3>
                <p>
                  Sua dedicação salva vidas e transforma comunidades.
                </p>
              </article>
    
              <article className={Styles.voluntario_card}>
                <h3>Crescimento Pessoal</h3>
                <p>
                  Desenvolva habilidades e cresça profissionalmente.
                </p>
              </article>
    
              <article className={Styles.voluntario_card}>
                <h3>Comunidade</h3>
                <p>
                  Faça parte de uma rede de profissionais comprometidos.
                </p>
              </article>
            </div>
          </section>  
     
      {/* ======================== */}
      {/* FORMULÁRIO */}
      {/* ======================== */}
      <section className={Styles.formWrapper}>
        <form className={Styles.form} onSubmit={handleFormSubmit} noValidate>
          <h2>Inscrição para Voluntários</h2>

          <div className={Styles.group}>
            <label>Dados Pessoais</label>

            <div className={Styles.twoFields}>
              <input
                name="nome"
                type="text"
                placeholder="Seu Nome *"
                value={formData.nome}
                onChange={handleInputChange}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Seu Email *"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <input
              name="telefone"
              type="text"
              placeholder="Seu Telefone *"
              value={formData.telefone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className={Styles.group}>
            <label>Mensagem Adicional</label>
            <textarea
              name="mensagem"
              placeholder="Conte-nos porque você quer ser voluntário..."
              value={formData.mensagem}
              onChange={handleInputChange}
            />
          </div>

          <p className={Styles.info}>Entraremos em contato para mais informações</p>

          <button type="submit" className={Styles.btnGreen} disabled={isSending}>
            {isSending ? "Enviando..." : "Enviar Inscrição"}
          </button>
        </form>
      </section>
  </main>;
}


