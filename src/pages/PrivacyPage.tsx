import { contactEmail } from '../lib/site';

function PrivacyPage() {
  return (
    <main className="privacy-page">
      <div className="container">
        <h1>Adatkezelési tájékoztató</h1>
        <section>
          <h2>1. Adatkezelő</h2>
          <p>
            GORAFORM Korlátolt Felelősségű Társaság
            <br />
            Székhely: 2600 Vác, Hattyú utca 47. B. ép. 1. em. 2. ajtó
            <br />
            E-mail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        </section>

        <section>
          <h2>2. Kapcsolatfelvétel</h2>
          <p>
            Ha a kapcsolatfelvételi űrlapon vagy e-mailben kapcsolatba lép
            velünk, a megadott nevét, cégnevét, e-mail-címét és az üzenetben
            közölt adatokat a megkeresés kezeléséhez és megválaszolásához,
            valamint ajánlatkérés esetén az ajánlat előkészítéséhez használjuk.
            Az üzenetben nem szükséges különleges személyes adatot megadni.
          </p>
          <p>
            A megkereséshez kapcsolódó adatokat a megkeresés lezárásáig
            kezeljük, majd töröljük, kivéve, ha jogszabály hosszabb megőrzést ír
            elő. Az űrlapon megadott adatok kezelésének jogalapja az Ön
            hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont). Az e-mailes
            kapcsolatfelvétel pontos jogalapja még jogi egyeztetést igényel.
          </p>
        </section>

        <section>
          <h2>3. Weboldal és helyi tárolás</h2>
          <p>
            A sütibeállításokat, a választás időpontját és a mérési azonosítót a
            böngésző helyi tárhelyén tároljuk, és 180 napig vesszük figyelembe.
            A lejárt beállítást a következő látogatáskor töröljük. A választás a
            láblécben található „Süti beállítások” gombbal bármikor módosítható;
            a beállítások a böngészőben is törölhetők.
          </p>
          <p>
            A Google Analytics a weboldal látogatottságának elemzésére szolgál.
            A statisztikai méréshez használt sütik és egyedi azonosítók
            kizárólag előzetes hozzájárulás alapján használhatók. A mérés az
            oldallátogatásokkal, az eszközzel és a böngészővel kapcsolatos
            adatokat érintheti. A hozzájárulás a sütibeállítások között bármikor
            visszavonható.
          </p>
          <p>
            A statisztikai sütik közé tartozik a <code>_ga</code>, valamint a
            mérési azonosítóhoz tartozó, <code>_ga_</code> kezdetű süti.
            Élettartamuk a beállítás szerint 180 nap. A Google Analytics
            rendszerében tárolt adatok megőrzési idejét a szolgáltatás
            adatmegőrzési beállítása határozza meg.
          </p>
          <p>
            A tárhelyszolgáltatás során keletkező naplóadatok köre, célja,
            jogalapja és megőrzési ideje még ellenőrzésre szorul.
          </p>
        </section>

        <section>
          <h2>4. Szolgáltatók és adattovábbítás</h2>
          <p>
            A weboldal Vercel-környezetben kerül közzétételre. Az
            e-mail-szolgáltató a Rackhost Zrt. (6722 Szeged, Tisza Lajos körút
            41.; <a href="mailto:info@rackhost.hu">info@rackhost.hu</a>).
          </p>
          <p>
            A szolgáltatók pontos adatfeldolgozói szerepe, a kezelt adatok köre,
            az igénybe vett további szolgáltatók és az esetleges EU-n kívüli
            adattovábbítás feltételei még tisztázandók.
          </p>
        </section>

        <section>
          <h2>5. Az érintettek jogai</h2>
          <p>
            A vonatkozó feltételek mellett kérheti személyes adataihoz való
            hozzáférését, helyesbítését, törlését vagy az adatkezelés
            korlátozását; tiltakozhat az adatkezelés ellen, illetve élhet az
            adathordozhatósághoz való jogával. Hozzájáruláson alapuló
            adatkezelés esetén hozzájárulását bármikor visszavonhatja; ez nem
            érinti a visszavonás előtti adatkezelés jogszerűségét. Kérelmét az{' '}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a> címre
            küldheti.
          </p>
          <p>
            Panasszal fordulhat a Nemzeti Adatvédelmi és Információszabadság
            Hatósághoz (<a href="https://www.naih.hu/">naih.hu</a>), továbbá
            bírósági jogorvoslatot is igénybe vehet.
          </p>
        </section>
      </div>
    </main>
  );
}

export default PrivacyPage;
