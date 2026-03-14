import React from 'react';
import { Container, Row } from 'react-bootstrap';
import { HadithCard, PillarCard, ZikrCard } from './Cards';


function MainContainer (){
    return (
        <>
        
      <Container className="py-5">
        
        {/* --- SECTION HADITHS --- */}
        <div className="mb-5">
          <div className="section-title">
            <img src="/hadith.jpg" width="50" className="me-3" alt="icon"/>
            <div>
              <h2 className="mb-0 text-success">Hadiths</h2>
              <small className="text-muted fs-6">Tirés de Boukhari et Mouslim</small>
            </div>
          </div>
          <Row className="g-4">
            <HadithCard 
              text="Les actes ne valent que par les intentions, et chaque homme n’aura que ce qu’il a eu comme intention."
              author="Omar ibn Al-Khattab (رضي الله عنه)"
              
            />
            <HadithCard 
              text="Aucun d’entre vous ne sera véritablement croyant tant qu’il n’aimera pas pour son frère ce qu’il aime pour lui-même."
              author="Anas ibn Malik (رضي الله عنه)"
            />
             <HadithCard 
              text="Celui qui croit en Allah et au Jour dernier, qu’il dise du bien ou qu’il se taise."
              author="Abou Houreira (رضي الله عنه)"
            />
             <HadithCard 
              text="La religion c'est le bon conseil. Nous avons demandé : envers qui ? Il a dit : envers Allah, Son Livre, Son Messager, les dirigeants des musulmans et leur peuple."
              author="Tamim Ad-Dari  (رضي الله عنه)"
            />
             <HadithCard 
              text="Fait partie du bel islam d'une personne, le fait de délaisser ce qui ne la concerne pas."
              author="Abou Houreira  (رضي الله عنه)"
            />
            <HadithCard 
              text="Ne vous mettez pas en colère. Il répéta cela à plusieurs reprises : Ne vous mettez pas en colère"
              author="Abou Houreira (رضي الله عنه)"
            />
          </Row>
        </div>

        {/* --- SECTION LES 5 PILIERS --- */}
        <div className="mb-5">
          <div className="section-title">
            <img src="/piliers.jpg" width="50" className="me-3" alt="icon"/>
            <div>
              <h2 className="mb-0 text-success">Les 5 Piliers de l'Islam</h2>
              <small className="text-muted fs-6">Les fondements de la foi musulmane</small>
            </div>
          </div>
          <Row className="g-3 ">
            <PillarCard title="La Chahada (الشهادة)" desc="L'attestation de foi : témoigner qu'il n'y a de divinité digne d'adoration qu'Allah..." icon="☝️" />
            <PillarCard title="La Salat (الصلاة)" desc="La prière rituelle accomplie cinq fois par jour : Fajr, Dhuhr, Asr, Maghrib et Isha." icon="🕌" />
            <PillarCard title="La Zakat (الزكاة)" desc="L'aumône obligatoire, soit 2,5% de l'épargne annuelle." icon="🪙" />
            <PillarCard title="Le Sawm (الصوم)" desc="Le jeûne du mois de Ramadan, de l'aube au coucher du soleil." icon="🌙" />
            <PillarCard title="Le Hajj (الحج)" desc="Le pèlerinage à La Mecque, obligatoire au moins une fois dans la vie pour celui qui en a les moyens." icon="🕋" />
          </Row>
        </div>
        

        {/* --- SECTION ZIKR --- */}
        <div className="mb-0">
          <div className="section-title">
            <img src="/zikr.jpg" width="50" className="me-3" alt="icon"/>
             <div>
            <h2 className="mb-0 ms-2 text-success">Zikr & Invocations</h2>
             <small className="text-muted fs-6">Enseignés par le Prophète ﷺ </small>
             </div>
          </div>
          <Row className="g-4  ">
            <ZikrCard arabic="سُبْحَانَ اللهِ" phonetic="Subhan'Allah " trans="Gloire à Allah" repeat=" 33 fois après chaque prière" />
            <ZikrCard arabic="الْحَمْدُ لِلَّهِ" phonetic="Al-hamdulillah" trans="Louange à Allah" repeat="  33 fois après chaque prière" />
            <ZikrCard arabic="اللهُ أَكْبَرُ" phonetic="Allahu Akbar" trans="Allah est le Plus Grand" repeat=" 34 fois après chaque prière" />
            <ZikrCard arabic="لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ" phonetic="La ilaha illa Allah wahdahu la sharika lah" trans="Il n'y a de divinité digne d'adoration qu'Allah, Seul, sans associé" repeat=" À dire 100 fois par jour efface les péchés" />
            <ZikrCard arabic="أَسْتَغْفِرُ اللَّهَ" phonetic="Astaghfirullah" trans="Je demande pardon à Allah" repeat="  fréquemment, surtout après les prières" />
            <ZikrCard arabic="لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ" phonetic="La hawla wa la quwwata illa billah" trans="Il n'y a de force ni de puissance qu'en Allah" repeat=" Un trésor parmi les trésors du Paradis" />
          </Row>
        </div>

      </Container>


      
      

        </>
    )
}


export default MainContainer;