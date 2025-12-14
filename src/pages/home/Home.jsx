import { Link } from "react-router-dom";
import Styles from "./home.module.scss";
import mainImage from "../../assets/home/medico-dentista.png";
import badgeIcon from "../../assets/home/telescopio.png";

export default function HomePage() {
  return (
    <main>
      <section className={Styles.heroSection}>
        <div className={Styles.textArea}>
          <div className={Styles.badgeBox}>
            <img src={badgeIcon} alt="imagem telescópio" />
            <span className={Styles.badge}>Saúde para todos</span>
          </div>

          <h1>Saúde e cuidado sem barreiras</h1>
          <p>
            Um projeto dedicado a oferecer atendimento médico e odontológico
            gratuito para pessoas que mais precisam na nossa comunidade.
          </p>
          <div className={Styles.buttons}>
            <Link to="/voluntario">
              <button className={Styles.primaryBtn}>Seja Voluntário</button>
            </Link>
            <a href="">
              <button className={Styles.secondaryBtn}>Como Ajudar</button>
            </a>
          </div>
        </div>

        <div className={Styles.imageArea}>
          <img src={mainImage} alt="Profissional voluntário da saúde" />
        </div>
      </section>

      <section className={Styles.missao}>
        <h2>Nossa Missão</h2>
        <p className={Styles.missao_text}>
          Transformar vidas através do acesso universal a saúde de qualidade
        </p>

        <div className={Styles.missao_cards}>
          <article className={Styles.missao_card}>
            <h3>Acesso Equitativo</h3>
            <p>
              Garantir que todos tenham acesso a cuidados de saúde de qualidade,
              independentemente de sua condição financeira.
            </p>
          </article>

          <article className={Styles.missao_card}>
            <h3>Comunidade Forte</h3>
            <p>
              Construir uma rede de profissionais de saúde dedicados a servir
              com compaixão e profissionalismo.
            </p>
          </article>

          <article className={Styles.missao_card}>
            <h3>Bem-estar Total</h3>
            <p>
              Oferecer atendimento integral em medicina geral e odontologia para
              melhorar a qualidade de vida.
            </p>
          </article>
        </div>
      </section>

      <section className={Styles.impacto}>
        <h2>Nosso Impacto</h2>
        <p className={Styles.impacto_text}>
          Transformando a saúde de nossa comunidade, um paciente de cada vez!
        </p>

        <div className={Styles.impacto__cards}>
          <article className={Styles.impacto__card}>
            <h3>2,500+</h3>
            <p>Pessoas Atendidas</p>
          </article>

          <article className={Styles.impacto__card}>
            <h3>150+</h3>
            <p>Profissionais Voluntários</p>
          </article>

          <article className={Styles.impacto__card}>
            <h3>98%</h3>
            <p>Satisfação dos Pacientes</p>
          </article>

          <article className={Styles.impacto__card}>
            <h3>5+</h3>
            <p>Anos de Dedicação</p>
          </article>
        </div>
      </section>
    </main>
  );
}
