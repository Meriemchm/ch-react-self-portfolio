// Normalises the link fields of a project entry (see Data/Projects.jsx).
// A project either has one link (hcode / hdemo) or several labelled ones
// (subRepos / subDemo). Empty strings mean "not available".
export const getProjectLinks = ({ hcode, hdemo, subRepos, subDemo }) => {
  const code = subRepos?.length
    ? subRepos.map(({ label, link }) => ({ label: `Code: ${label}`, href: link }))
    : hcode
    ? [{ label: "Source code", href: hcode }]
    : [];

  const demo = !hdemo
    ? []
    : subDemo?.length
    ? subDemo.map(({ label, link }) => ({ label: `Live: ${label}`, href: link }))
    : [{ label: "Visit live site", href: hdemo }];

  return { code, demo };
};
