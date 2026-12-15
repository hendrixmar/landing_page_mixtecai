# Landing de San Pedro Cholula

La imagen de producción sirve únicamente la exportación estática de Next.js. El contacto abre WhatsApp. El diagnóstico, OpenRouter y SQLite quedan fuera de la imagen. El Compose de desarrollo conserva el diagnóstico.

Woodpecker requiere aprobación para contribuciones de forks. Los PR ejecutan pruebas, compilación y Trivy. Cada push a main publica la imagen prod-SHA en Crisol. Trivy analiza la misma imagen antes de que scripts/deploy.py solicite el despliegue a Dokploy. La integración utiliza pulp_user y pulp_password del registro y los secretos mixtecai_url, mixtecai_key y mixtecai_compose del repositorio para push.

Dokploy administra el certificado de artesanosdigitales.cloud y enruta al puerto 8080 del servicio web. El MX apunta al dominio raíz. Conserva A y AAAA con resolución directa. No actives el proxy web en esos registros.

Verifica que /health devuelva el SHA completo publicado. Si necesitas revertir una versión, revierte el cambio mediante un PR y sigue el mismo proceso de entrega.
