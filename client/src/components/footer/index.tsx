import "./style.css";

export const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">

        <img
          src="/assets/logo-loja.png"
          alt="Logo da Katiau"
          className="footer-logo"
        />

        <div className="footer-info">
          <h2>KATIAU - PROJETO EDUCATIVO DISCIPLINA PW44S</h2>

          <p>
            CNPJ: 40.002.892/2002-02 | São Lourenço do Oeste - SC
          </p>

          <p>
            Este site não possui fins comerciais.
            Desenvolvido exclusivamente para fins acadêmicos
            e educacionais.
          </p>
        </div>

        <div className="footer-atendimento">
          <h3>ATENDIMENTO</h3>

          <p className="footer-horario">
            De segunda a sexta das 8:30 às 12h / 13h às 18h
          </p>

          <p>
            SOMOS E-COMMERCE - NÃO TEMOS ATENDIMENTO LOCAL
          </p>
        </div>

        <div className="footer-creditos">
          <p>
            Desenvolvido por
            <strong> Tiago Deon De Bona </strong>
            - RA2775069
          </p>
        </div>

      </div>

    </footer>
  );
};
