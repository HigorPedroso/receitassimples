export default function cloudinaryLoader({ src, width, quality }) {
  // Para imagens locais, não modificar
  if (src.startsWith('/')) {
    return src;
  }
  
  // Para URLs que já incluem Cloudinary, apenas retornar
  if (src.includes('res.cloudinary.com')) {
    return src;
  }
  
  // Para outras URLs, aplicar transformação Cloudinary
  const params = [`w_${width}`, 'f_webp'];
  
  if (quality) {
    params.push(`q_${quality}`);
  }
  
  return `https://res.cloudinary.com/dxhpovyg1/image/fetch/${params.join(',')}/${encodeURIComponent(src)}`;
}