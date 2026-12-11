/* Autores y licencias de las fotos provisorias (photos.mjs credits). Al cambiarlas por fotos propias
   del centro, esta lista se achica o desaparece, junto con la página /creditos. */
const CREDITS = [
  ["Middler-aged_woman_stretches_and_relaxes_at_home_in_morning_light.jpg", "Shixart1985", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"],
  ["Stressed_woman_in_home_office_takes_break_to_stretch_and_relieve_neck_tension_during_work_hours.jpg", "Shixart1985", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"],
  ["Acupuncture_(812874290).jpg", "Lars Plougmann", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0"],
  ["Tteum_(moxibustion).jpg", "국립국어원", "CC BY-SA 2.0 KR", "https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en"],
  ["CHLI_Acupuncture_Room_2014.JPG", "Patrick Pelletier", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"],
  ["Sujichim_(hand_acupuncture).jpg", "국립국어원", "CC BY-SA 2.0 KR", "https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en"],
  ["Woman_enjoying_a_drink_while_standing_by_the_window_in_a_kitchen_during_the_morning.jpg", "Shixart1985", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"],
  ["Person_uses_a_glass_dropper_to_dispense_liquid_from_an_amber_bottle_in_a_kitchen.jpg", "Shixart1985", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"],
  ["Vitamin_E_(31992676570).jpg", "Oregon State University", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0"],
  ["Herbal_Tea_01.jpg", "PagesAndPathsPH", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.es"],
  ["Gyogynovenyek1.jpg", "Szalkijanos", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"],
  ["Hand-Akupunktur.jpg", "E.duerselen", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"],
] as const;

export function CreditsList() {
  return (
    <ul className="rows">
      {CREDITS.map(([file, by, lic, licUrl]) => (
        <li key={file}>
          <span className="rows__name">
            <a href={`https://commons.wikimedia.org/wiki/File:${file}`} target="_blank" rel="noopener">{by}</a>
          </span>
          <p><a href={licUrl} target="_blank" rel="noopener">{lic}</a></p>
        </li>
      ))}
    </ul>
  );
}
