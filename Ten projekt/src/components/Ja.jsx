import React from "react";
import photo1 from '/images/ja.jpg'

function Linki() {
  return (
    <div className="tekscior">
      <div className="home">
        <div className="home__div">
          <img src= {photo1} alt="" />
          <div className="home__div--div">
            <h1>Oliwier</h1>
            <h1>Walasiński</h1>
          </div>
          <div className="home__div--plastus">
            <div>
              <a href="https://www.linkedin.com/in/oliwier-walasi%C5%84ski/">
                <img src="https://static.wixstatic.com/media/6ea5b4a88f0b4f91945b40499aa0af00.png/v1/fill/w_25,h_25,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ea5b4a88f0b4f91945b40499aa0af00.png" alt="" />
              </a>
              <a href="https://github.com/januszklapek">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg" alt="" /> 
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="tekscior--divek">
        <h1>Cześć</h1>
        <div className="tekscior--divek--co_znam">
          <h1>Jestem młodzieżowym radnym dzielnicy Praga Południe, uczniem XLVII Liceum Ogólnokształcącego im. Stanisława Wyspiańskiego i pasjonatem wszystkiego, co łączy kreatywność z działaniem.
Uwielbiam sporty wyczynowe, szczególnie jazdę na rowerze, snowboard i windsurfing, które uczą mnie wytrwałości i odwagi. Poza sportem rozwijam się w kierunku informatyki i elektroniki — lubię tworzyć, lutować i programować własne projekty.
Jestem osobą, która zawsze szuka nowych wyzwań, lubi działać społecznie i wierzy, że technologia może realnie wpływać na poprawę życia innych. </h1>
        </div>
      </div>
    </div>
  );
 }
export default Linki;




    