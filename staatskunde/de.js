/* Német feliratok az apphoz: a „Csak DE” módban a teljes felület németül jelenik meg. */
(function(){try{
const de=()=>state.lang==="de",q1=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const lbl=all("#home>div .lbl"),sum=all("#home summary"),fn=all("#home footer .note"),B=(s,i)=>all(s+" button")[i];
// [elem, német HTML, (magyar HTML, ha a magyar mód felirata is változik)]
const T=[
 [q1("header.top h1"),"Die Schweiz verstehen"],
 [q1("header.top .sub"),"Staatskunde auf Deutsch und Ungarisch · mit Fragen zum Kanton St. Gallen"],
 [lbl[0],"Sprache","Nyelv · Sprache"],
 [B("#segLang",0),"DE + HU<br><small>zweisprachig</small>","DE + HU<br><small>kétnyelvű · zweisprachig</small>"],
 [B("#segLang",1),"Nur Deutsch<br><small>wie an der Prüfung</small>","Csak DE · Nur Deutsch<br><small>mint a vizsgán · wie an der Prüfung</small>"],
 [lbl[1],"Fragen"],
 [B("#segScope",0),"Alle<br><small>Schweiz + St. Gallen</small>"],
 [B("#segScope",1),"Nur ganze Schweiz<br><small>für andere Kantone</small>"],
 [q1("#startExam b"),"Probeprüfung"],[q1("#startAll b"),"Gemischt üben"],[q1("#startWrong b"),"Fehler wiederholen"],
 [q1("#home .section-title"),"Test und Übung nach Thema"],
 [sum[0],"🔊 Vorlesen einstellen"],
 [all("#voiceBox .lbl")[0],"Stimme"],
 [q1("#voiceTest"),"Probe: «Grüezi! Willkommen beim Staatskundetest.»"],
 [q1("#voiceBox .small"),"Tipp: Am natürlichsten klingen Schweizer Stimmen (de-CH) und Stimmen mit «Natural / Premium / Enhanced» im Namen. Unter Windows gibt es im Browser Edge die Stimmen «Leni» und «Jan» (Schweiz). Auf dem iPhone lassen sich bessere deutsche Stimmen unter Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen laden."],
 [q1("#resetBtn"),"Ergebnisse löschen"],
 [fn[0],"Keine offizielle Fragensammlung. 530 Fragen betreffen die ganze Schweiz, 70 den Kanton St. Gallen. Nicht nur jeder Kanton, auch die Gemeinden können eigene Prüfungsfragen haben, und vielleicht ist am Wohnort gar kein Test nötig. Am besten fragt man bei der Wohngemeinde nach. Stand: Dezember 2026. Die offiziellen Prüfungsfragen können abweichen. Veränderliche Angaben (z. B. Mitglieder der Regierung) sollte man vor der Prüfung überprüfen. Die Knöpfe 📷 Bilder und 🗺️ Karte öffnen externe Seiten."],
 [sum[1],"Quellen und Lizenzen"],
 [q1("#home footer details p"),"Karte: generalisierte Grenzen des Bundesamts für Statistik (BFS) / swisstopo, aufbereitet mit dem Paket swiss-maps."],
 [q1("#speakHu"),"🔊 Auf Ungarisch anhören"],[q1("#revealBtn"),"Ungarisch anzeigen"],
 [q1("#againBtn"),"Nochmals"],[q1("#homeBtn"),"Startseite"]
].filter(t=>t[0]).map(t=>[t[0],t[1],t[2]||t[0].innerHTML]);
const rateLbl=all("#voiceBox .lbl")[1].firstChild,aria=[["#quitBtn","Zurück","Vissza"],["#speakBtn","Vorlesen","Felolvasás"]];
function apply(){const d=de();
 document.documentElement.lang=d?"de":"hu";document.title=d?"Die Schweiz verstehen":"Ismerd meg Svájcot!";
 T.forEach(t=>{const h=d?t[1]:t[2];if(t[3]!==h){t[0].innerHTML=h;t[3]=h}});
 rateLbl.data=d?"Geschwindigkeit: ":"Sebesség: ";aria.forEach(a=>q1(a[0]).setAttribute("aria-label",d?a[1]:a[2]));
 if(fn[1])fn[1].style.display=d?"none":"";
 const o=q1("#voiceSel option");if(o&&!voices.length)o.textContent=d?"Keine deutsche Stimme auf diesem Gerät":"Nincs német hang ezen az eszközön";
}
const rh=renderHome;renderHome=function(){rh();apply();if(!de())return;
 const P=pool0(),w=P.filter(q=>state.wrong.includes(q.id)).length;
 $("allInfo").textContent=P.length+" Fragen in zufälliger Reihenfolge";
 $("examInfo").textContent=Math.min(40,P.length)+" zufällige Fragen aus allen 6 Themen";
 $("wrongInfo").textContent=w?(w===1?"1 Frage":w+" Fragen")+" zum Wiederholen":"Noch keine falsche Antwort";
 all("#modList .topic").forEach((c,i)=>{const m=MODULES[i],n=P.filter(q=>q.m===m.id).length,best=state.best[m.id+state.scope]||0,tb=state.best["t"+m.id+state.scope];
  c.querySelector(".txt b").textContent=m.id+". "+m.de;c.querySelector(".txt small").textContent="";
  c.querySelector("[data-test]").innerHTML="📝 Test<small>"+(tb===undefined?Math.min(20,n)+" Fragen":"Bestwert: "+tb+"%")+"</small>";
  c.querySelector("[data-mod]").innerHTML="📖 Üben<small>alle "+n+" Fragen"+(best?" · "+best+"%":"")+"</small>"});
};
const rq=renderQ;renderQ=function(){rq();apply();if(!de())return;const q=run.pool[run.i],m=MODULES.find(x=>x.id===q.m);$("qtag").innerHTML=m.icon+" Thema "+m.id+" &nbsp;"+badge(q)};
const huParts=()=>[...all(".opt .hu,#expl .hu,#speakExplHu,#qhu,#speakHu")];
const oc=$("opts").onclick;$("opts").onclick=function(e){
 const b=e.target.closest(".opt"),neu=b&&!b.disabled;oc.call(this,e);if(!neu||!de())return;
 const ok=!b.classList.contains("bad");$("expl").querySelector("b").textContent=ok?"✅ Richtig!":"❌ Leider falsch";
 $("speakExpl").setAttribute("aria-label","Erklärung vorlesen");$("speakExplHu").textContent="🔊 Erklärung auf Ungarisch";
 huParts().forEach(x=>x.classList.add("hidden"));$("revealBtn").classList.remove("hidden");
 $("nextBtn").textContent=run.i+1<run.pool.length?"Weiter →":"Ergebnis →";
 all("#media .links a").forEach(a=>{a.textContent=a.textContent.replace("Képek","Bilder").replace("Térkép","Karte")});
};
const rv=$("revealBtn").onclick;$("revealBtn").onclick=function(e){rv.call(this,e);huParts().forEach(x=>x.classList.remove("hidden"))};
const fi=finish;finish=function(){fi();if(!de())return;
 const pct=Math.round(run.correct/run.pool.length*100);
 $("resText").textContent=pct>=80?"Grossartig! Das sitzt schon gut.":pct>=60?"Du bist auf gutem Weg! Wiederhole die falschen Fragen.":"Mit Übung klappt es! Schau dir die Erklärungen an.";
 $("resReview").querySelector("b").textContent=run.missed.length?"Diese Fragen lohnt es sich anzuschauen:":"Alle Antworten waren richtig! 🎉";
 all("#resReview .qhu").forEach(x=>x.classList.add("hidden"));
};
const rs=$("resetBtn").onclick;$("resetBtn").onclick=function(e){if(!de())return rs.call(this,e);if(confirm("Möchtest du deine Ergebnisse wirklich löschen?")){state.best={};state.wrong=[];save();renderHome()}};
renderHome();
}catch(e){console.error(e)}})();
