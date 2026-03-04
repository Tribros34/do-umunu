# 1. Aşama: Uygulamayı Derleme (Build Stage)
FROM node:20-alpine AS builder

# Çalışma dizinini ayarla
WORKDIR /app

# Paket dosyalarını kopyala ve bağımlılıkları yükle
COPY package.json package-lock.json* ./
RUN npm ci

# Tüm proje dosyalarını kopyala
COPY . .

# Vite build komutu ile uygulamayı derle
RUN npm run build

# 2. Aşama: Nginx ile Sunma (Production Stage)
FROM nginx:alpine

# Nginx varsayılan kalıntılarını temizle
RUN rm -rf /usr/share/nginx/html/*

# İlk aşamada (builder) derlenen dosyaları Nginx serve klasörüne kopyala
COPY --from=builder /app/dist /usr/share/nginx/html

# İsteğe bağlı (SPA yönlendirmeleri kullanıyorsan işe yarar)
# React Router gibi bir paket kullansaydık yönlendirmeler için nginx.conf gerekirdi,
# şu an tek sayfa olduğu için Nginx'in varsayılan ayarı yeterlidir.

EXPOSE 80

# Nginx'i başlat
CMD ["nginx", "-g", "daemon off;"]
