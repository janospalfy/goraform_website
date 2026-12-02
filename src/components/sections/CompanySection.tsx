import { assets } from '../../lib/assets';

function CompanySection() {
  return (
    <section className="company section" id="rolunk">
      <div className="container">
        <div className="company__intro">
          <div>
            <p className="eyebrow">csapat és szakértelem</p>
            <h2>
              A GORAFORM mögött álló csapat — Fejlesztőasztaltól a kész
              szerkezetig
            </h2>
            <p className="company__lead">
              Egyesítjük a mérnöki innovációt és a kivitelezői tapasztalatot,
              hogy gyorsabb, biztonságosabb és hatékonyabb csúszózsalus
              megoldásokat adjunk az építőiparnak.
            </p>
          </div>
          <div className="company__guarantee">
            <img src={assets.featureIcon} alt="" width="49" height="44" />
            <h3>Szakértői Garancia &amp;&nbsp;Biztonság</h3>
            <p>
              Rendszereink üzemeltetése minden fázisban képzett szakértői
              irányítás mellett zajlik, biztosítva a zökkenőmentes haladást és a
              pontosságot.
            </p>
          </div>
        </div>

        <div className="company__story">
          <img
            className="company__story-background"
            src={assets.featureCard}
            alt=""
            width="1240"
            height="256"
          />
          <p>
            A GORAFORM Kft. a gyakorlati kivitelezési tapasztalatokból és a
            piaci igényekre adott mérnöki válaszokból született. Saját
            fejlesztésű csúszózsalu-rendszereinket olyan szakértői gárda
            alkotja, amely a gépészeti tervezéstől az acélszerkezeti gyártáson
            át a helyszíni operációig a teljes folyamatot lefedi.
          </p>
          <p>
            Célunk, hogy a hazai és nemzetközi magasépítésben olyan univerzális
            és költséghatékony technológiát biztosítsunk, amely a legszigorúbb
            határidők és geometriai követelmények mellett is megbízhatóan
            teljesít.
          </p>
        </div>
      </div>
    </section>
  );
}

export default CompanySection;
