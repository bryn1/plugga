# plugga

Studieportaler för elever, publicerat på **https://sibbamala.com/plugga**.

Publicerad statisk webbplats. Innehållet speglas av portföljvärden (vm106) från
detta publika repo och serveras under prefixet `/plugga/`.

## Struktur

```
hosting.yaml               # vm106-hostkonfiguration (static, name=plugga)
index.html                 # hubbsida: https://sibbamala.com/plugga/
fysik/index.html           # fysiksamling: https://sibbamala.com/plugga/fysik/
fysik/universum/index.html # Universum: https://sibbamala.com/plugga/fysik/universum/
fysik/atomfysik/index.html # Atomfysik: https://sibbamala.com/plugga/fysik/atomfysik/
fysik/ljud/index.html      # Ljud (Akustik): https://sibbamala.com/plugga/fysik/ljud/
fysik/ljus/index.html      # Ljus (Optik): https://sibbamala.com/plugga/fysik/ljus/
fysik/rorelse-och-kraft/index.html # Rörelse & Kraft: https://sibbamala.com/plugga/fysik/rorelse-och-kraft/
fysik/tryck/index.html     # Tryck: https://sibbamala.com/plugga/fysik/tryck/
matte/index.html              # Matematik-översikt: https://sibbamala.com/plugga/matte/
matte/skala/index.html     # Skala: https://sibbamala.com/plugga/matte/skala/
matte/vinklar1/index.html  # Vinklar: https://sibbamala.com/plugga/matte/vinklar1/
assets/plugga.css          # delad designsystem: tokens, typografi, kort, hero, brytpunkter
assets/img/fysik-hero.png  # genererad illustrationsplatå – fysik (vänlig läroboksillustration)
assets/img/matte-hero.png  # genererad illustrationsplatå – matematik (vänlig läroboksillustration)
DESIGN.md                  # design-systemets källsanning: tokens, typskala, komponentregler
```

En mapp `X/Y/` i repot serveras på `sibbamala.com/plugga/X/Y/` (nginx slår upp
`index.html` i mappen). Lägg till ett nytt ämne som en ny mapp och länka in den i
`index.html`.

## publicering

Repo:t är publikt. Reconcilern på VM350 upptäcker det automatiskt, speglar de
publicerbara filerna (`*.html`, assets) till `apps/plugga` och serverar det.
Endast webbfiler serveras publikt — `hosting.yaml` och denna README serveras inte.
