---
title: Dockerfile
description: Patrones del Dockerfile multi-stage de java-basic-api
tags: [docker, dockerfile, multi-stage]
---

Patrones que usa el `Dockerfile` de `java-basic-api`. Cada uno resuelve un problema concreto.

### Multi-stage: compilar en una imagen, correr en otra

La imagen final lleva solo el JRE y la app, no el JDK ni Gradle.

```dockerfile
FROM eclipse-temurin:21-jdk AS builder
# ...compila...

FROM eclipse-temurin:21-jre
COPY --from=builder /workspace/build/libs/*.jar app.jar
```

### Cachear dependencias: copiar build files antes que el código

Las dependencias se descargan en una capa que solo se invalida si cambian los archivos de build, no el código.

```dockerfile
COPY gradlew settings.gradle build.gradle ./
COPY gradle gradle
RUN chmod +x gradlew && ./gradlew --no-daemon dependencies > /dev/null

COPY src src
RUN ./gradlew --no-daemon bootJar -x test
```

### Separar el jar de Spring Boot en capas

Ordena de menos a más volátil: al reconstruir, solo se vuelven a subir las capas de arriba (la aplicación), no las dependencias.

```dockerfile
RUN java -Djarmode=tools -jar app.jar extract --layers --destination layers

COPY --from=extract /extract/layers/dependencies/ ./
COPY --from=extract /extract/layers/spring-boot-loader/ ./
COPY --from=extract /extract/layers/snapshot-dependencies/ ./
COPY --from=extract /extract/layers/application/ ./
```

### Correr como usuario no root

```dockerfile
RUN useradd --system --uid 10001 --no-create-home appuser
USER appuser
```

### Valor por defecto de una variable de entorno

Se sobreescribe con `docker run -e APP_HOST=...`.

```dockerfile
ENV APP_HOST=docker
```

### Limitar la memoria de la JVM según el contenedor

```dockerfile
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
```
