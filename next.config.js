// Static export: the whole blog is plain files in out/, hostable anywhere (GitHub Pages).
module.exports = {
  output: 'export',
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true }, // old standalone config; run `yarn lint` separately
};
