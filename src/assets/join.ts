/** Joins the sentences that apply right now into a paragraph. */
export const join = (...sentences: (string | false)[]) => sentences.filter(Boolean).join(' ');
