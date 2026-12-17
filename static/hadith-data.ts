// The hadith corpus, built as its own file so the app's first paint does not wait
// for ~2 MB of base64 text to be parsed. corpus.ts loads this script the first
// time a screen asks for hadith.
import { HADITH_GZ } from '../src/data/hadith';

(window as unknown as { __HADITH_GZ__?: string }).__HADITH_GZ__ = HADITH_GZ;
