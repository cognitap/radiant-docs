# Font verification fixture

`InterVariable.ttf` is the unmodified Inter v4.1 Roman variable font from
https://raw.githubusercontent.com/rsms/inter/v4.1/docs/font-files/InterVariable.ttf.
Its SHA-256 is recorded in `public/fonts/workshop/manifest.json`; the complete
[Inter license](../../public/fonts/workshop/Inter-LICENSE.txt) accompanies it.
It is a test fixture, outside the static site's public assets. The Node tests
read it to check OpenType metadata parsing and that exports carry no font bytes,
without making tests depend on upstream servers.
