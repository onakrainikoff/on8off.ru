---
title: "Зеркалирование зависимостей maven/gradle через nexus"
summary: "Рассмотрим данную тему, так как на практике это позволяет существенно ускорять сборки проектов."
date: "2022-03-18"
draft: false
tags:
- Nexus
- Java
repoUrl: https://github.com/onakrainikoff/nexus-mirroring
---

Использование локального/корпоративного сервера nexus позволяет как хранить артефакты наших проектов, так и делать зеркалирование для артефактов из внешних репозиториев.

Зеркалирование сокращает время загрузки артефактов из вне и предохраняет от недоступности внешних репозиториев (что на данный момент может стать весьма актуальным).

## Развертывание nexus

Для демо проекта развернем nexus через [docker-compose](https://github.com/onakrainikoff/nexus-mirroring/blob/main/nexus/docker-compose.yml.):

```
cd nexus
docker-compose up -d
```

## Настройка nexus

Переходим в Server administration and configuration -> Repository -> Repositories -> Кнопка Create repository:

![alt text](image.png)

Нам необходимо создать 2 maven репозитория с типом proxy:

![alt text](image-1.png)

Первый репозиторий называем `maven-central` и указываем Remote storage `https://repo1.maven.org/maven2/`. Обратите внимание, что он может быть уже создан по дефолту. Второй репозиторий называем `gradle-plugins` и указываем Remote storage `https://plugins.gradle.org/m2/`.

## Maven

Здесь все достаточно просто, нам достаточно добавить следующую конфигурацию в файл `~/.m2/setting.xml`:

```xml
<mirrors>
    <mirror>
        <id>nexus-mirror-central</id>
        <name>nexus-mirror-central</name>
        <mirror0f>*</mirror0f>
        <url>http://localhost:8081/repository/maven-central/</url>
    </mirror>
</mirrors>
```

Теперь соберем наш тестовый maven проекта (`mvn clean install`) и проверим, что в nexus появились артефакты из внешних репозиториев:

![alt text](image-2.png)

## Gradle

Здесь придется слегка повозиться. Сначала добавим в конфигурацию в файл `~/.gradle/gradle.properties`:

```
nexusUrl = http://localhost:8081/
```

Далее в gradle проекте в файле `build.gradle` подключим репозиторий maven-central следующим образом:

```
repositories {
    maven {
        url "$nexusUrl/repository/maven-central/"
        allowInsecureProtocol true
    }
}
```

Затем в файле `settings.gradle` подключим репозиторий для плагинов:

```
pluginManagement {
    repositories {
        maven {
            url "$nexusUrl/repository/gradle-plugins/"
            allowInsecureProtocol true
        }
    }
}
rootProject.name = 'gradle-project'
```

Теперь соберем наш тестовый gradle проект (`gradle clean build`) и проверим, что в nexus появились артефакты из внешних репозиториев:

![alt text](image-3.png)

## Эпилог
Nexus далеко не единственный продукт, который позволяет делать зеркалирование. Выбор конкретного сервера для maven репозитория, остается в первую очередь на ваше усмотрение - на конфигурацию maven/gradle, описанную выше, концептуально это повлиять не должно.