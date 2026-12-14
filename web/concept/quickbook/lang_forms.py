# Quick form markup for the /pl, /lt and /ru pages (14 Dec 2026). Option values stay English (they go to ABJ's inbox).
import json
T = {
 'pl': dict(aria='Umów bezpłatną wizytę projektową', n='Imię i nazwisko', ph='np. Anna Kowalska', p='Telefon', c='Kod pocztowy',
            opt='Opcjonalnie', r='Czego dotyczy?', choose='Wybierz', rooms=['Kuchnia','Sypialnia','Szafy','Ściana TV','Coś innego'],
            btn='Poproś o bezpłatną wizytę', call='Zadzwoń 01733 686767', wa='Zdjęcia na WhatsApp',
            more='Wolisz napisać więcej? <a href="/bookingform">Pełny formularz (po angielsku)</a> &middot; &#9733; 4.9 w Google &middot; 12 miesięcy gwarancji'),
 'lt': dict(aria='Užsakykite nemokamą dizaino vizitą', n='Vardas', ph='pvz. Rūta Kazlauskienė', p='Telefonas', c='Pašto kodas',
            opt='Neprivaloma', r='Kam reikia?', choose='Pasirinkite', rooms=['Virtuvė','Miegamasis','Spintos','TV siena','Kita'],
            btn='Užsakyti nemokamą vizitą', call='Skambinti 01733 686767', wa='Nuotraukos per WhatsApp',
            more='Norite parašyti daugiau? <a href="/bookingform">Išsami forma (anglų k.)</a> &middot; &#9733; 4.9 „Google“ &middot; 12 mėnesių garantija'),
 'ru': dict(aria='Запишитесь на бесплатный визит дизайнера', n='Ваше имя', ph='например, Анна Иванова', p='Телефон', c='Почтовый индекс',
            opt='Необязательно', r='Что нужно?', choose='Выберите', rooms=['Кухня','Спальня','Шкафы','ТВ-стена','Другое'],
            btn='Заказать бесплатный визит', call='Позвонить 01733 686767', wa='Фото в WhatsApp',
            more='Хотите рассказать подробнее? <a href="/bookingform">Полная форма (на английском)</a> &middot; &#9733; 4.9 в Google &middot; гарантия 12 месяцев'),
}
VAL = ['Kitchen','Bedroom','Wardrobe (Fitted/Sliding)','Media Wall','Other']
def form(lg, wa):
    t = T[lg]
    opts = '<option value="">%s</option>' % t['choose'] + ''.join('<option value="%s">%s</option>' % (v, l) for v, l in zip(VAL, t['rooms']))
    return ('<form class="qb" data-lang="%s" novalidate aria-label="%s"><div class="qb-g r4">'
      '<label class="qb-f" for="qb-n"><span>%s</span><input id="qb-n" name="name" type="text" autocomplete="name" placeholder="%s" required></label>'
      '<label class="qb-f" for="qb-p"><span>%s</span><input id="qb-p" name="phone" type="tel" autocomplete="tel" placeholder="07700 900123" inputmode="tel" required></label>'
      '<label class="qb-f" for="qb-c"><span>%s</span><input id="qb-c" name="postcode" type="text" autocomplete="postal-code" placeholder="%s" autocapitalize="characters"></label>'
      '<label class="qb-f" for="qb-r"><span>%s</span><select id="qb-r" name="room">%s</select></label></div>'
      '<p class="qb-pc" aria-live="polite"></p><input class="qb-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">'
      '<div class="acts"><button class="bt" type="submit">%s</button><a class="bt o" href="tel:+441733686767">%s</a>'
      '<a class="bt o" href="%s" target="_blank" rel="noopener">%s</a></div>'
      '<p class="qb-msg" role="alert" hidden></p><p class="qb-more">%s</p></form>') % (
      lg, t['aria'], t['n'], t['ph'], t['p'], t['c'], t['opt'], t['r'], opts, t['btn'], t['call'], wa, t['wa'], t['more'])
if __name__ == '__main__':
    print(json.dumps({lg: form(lg, '__WA__') for lg in T}, ensure_ascii=False))
