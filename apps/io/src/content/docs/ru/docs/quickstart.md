---
title: Быстрый старт
description: Выполните первый запрос DataTug с реальным применением политик доступа на демонстрационном проекте.
---

После [установки](/ru/docs/install) быстрее всего познакомиться с DataTug командой `datatug
demo`: она подготавливает и запускает настоящий демонстрационный проект, защищённый политиками доступа.
Если вы предпочитаете самостоятельно подготовить каталог проекта, перейдите к
[ручному способу](#2-manual-path-clone--serve---project). В любом случае в разделе 3
вы выполните одни и те же запросы с применением политик доступа.

<a id="1-datatug-demo--the-fastest-path"></a>
## 1. `datatug demo` — самый быстрый способ

```bash
datatug demo
```

Команда клонирует или обновляет
[`datatug-demo-project`](https://github.com/datatug/datatug-demo-project) в каталоге
`~/datatug/`, загружает и проверяет нужные SQLite-файлы Chinook, регистрирует
`demo-project-1`, а затем запускает его — это эквивалентно `datatug serve --project <dir> --as
admin --role admin`. При запуске команда выводит сообщения и продолжает работать:

```
Cloning/updating demo project repo from https://github.com/datatug/datatug-demo-project.git ...
Downloading SQLite version of Chinook database...
DataTug demo project is ready at ~/datatug/github.com/datatug/datatug-demo-project/demo-project-1
serve: 1 access policy document(s) loaded; serving as principal &{ID:admin Roles:[admin] Groups:[]}
DataTug agent API: http://localhost:8989/datatug
DataTug web UI for this agent: https://datatug.app/store/http-localhost:8989
...
Serving on: http://localhost:8989
```

(Многоточие `...` заменяет около 30 строк журнала регистрации маршрутов — команда `serve`
подключает все маршруты `/datatug/*`. Их описание см. в разделе [`datatug serve`](/ru/docs/reference/cli#datatug-serve).)

В другом терминале убедитесь, что сервер работает:

```bash
curl http://localhost:8989/datatug/ping   # -> pong
```

При следующем запуске `datatug demo` обновит клон и повторно проверит уже загруженные
SQLite-файлы. Чтобы принудительно выполнить новую загрузку или клонирование, передайте
`--reset-db` или `--reset-project`. Для этого способа SQLite-файл, который понадобится
в шаге 3, уже находится в `~/datatug/dbs/chinook-local.sqlite`, а проект — в
`~/datatug/github.com/datatug/datatug-demo-project/demo-project-1`; отдельно скачивать
или клонировать их не нужно. Перед запуском ручного способа на том же порту остановите
сервер сочетанием `Ctrl+C`.

<a id="2-manual-path-clone--serve---project"></a>
## 2. Ручной способ: клонировать и запустить `serve --project`

Хотите указать `serve` каталог проекта, которым управляете сами? Клонируйте
демонстрационный проект:

```bash
git clone https://github.com/datatug/datatug-demo-project
```

`demo-project-1` содержит политику доступа (`policies/customers.yaml`, см. шаг 3),
поэтому `serve` не запустится без указания субъекта доступа:

```bash
datatug serve --project ./datatug-demo-project/demo-project-1 --port 8989 \
  --as boss --role admin
```

Для запуска `serve` файл конфигурации не нужен. Команда выводит сообщения и продолжает работать:

```
serve: 1 access policy document(s) loaded; serving as principal &{ID:boss Roles:[admin] Groups:[]}
DataTug agent API: http://localhost:8989/datatug
DataTug web UI for this agent: https://datatug.app/store/http-localhost:8989
```

В другом терминале убедитесь, что сервер работает:

```bash
curl http://localhost:8989/datatug/ping   # -> pong
```

Веб-интерфейс (`datatug.app`) в принципе может подключиться к работающему агенту по
ссылке `DataTug web UI for this agent` из вывода выше (`/store/http-<host>:<port>` —
недавно CLI изменил формат URL, явно добавив схему). В актуальном аудите состояния
хаба `datatug/datatug` отмечено, что запросы веб-клиента к локальному агенту могут
получать 404 из-за отсутствующего префикса пути `/datatug`; в этом репозитории это
поведение повторно не проверялось. Надёжный путь на сегодня — использовать CLI, как
описано ниже.

## 3. Выполнить запрос с политиками доступа

В демонстрационном проекте есть политика доступа
(`demo-project-1/policies/customers.yaml`) с двумя ролями: `admin` (без ограничений) и
`support` (только строки для Канады; столбец `Email` скрыт). Формат файла описан в
разделе [Политики доступа](/ru/docs/concepts/access-policies).

Вам понадобится SQLite-файл Chinook. Если выше вы запускали `datatug demo`, файл уже
находится в `~/datatug/dbs/chinook-local.sqlite` — используйте этот путь ниже. Если вы
выбрали ручной способ, загрузите файл самостоятельно:

```bash
curl -fsSL -o chinook.sqlite \
  "https://github.com/datatug/chinook-database/blob/master/ChinookDatabase/DataSources/Chinook_Sqlite.sqlite?raw=true"
```

При роли `admin` возвращаются все столбцы `Customer`, включая `Email`:

```bash
datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-project/demo-project-1/policies \
  --as boss --role admin --format json
```

При роли `support` возвращаются только строки для Канады, а столбец `Email` полностью
отсутствует в результате: он не пустой — его нет.

```bash
datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-project/demo-project-1/policies \
  --as agent --role support --format json
```

## 4. Запросить данные из inGitDB

В демонстрационном проекте также есть коллекция inGitDB — заметки из обращений в
поддержку, связанные с клиентами и хранящиеся отдельно от SQL-базы:

```bash
datatug query run --db ingitdb://datatug-demo-project/demo-project-1/data/ingitdb \
  --from support-notes --no-policies
```

(`--no-policies` нужен потому, что в наборе политик проекта нет правила для этой
коллекции, а значение по умолчанию — `deny`. Без этого параметра субъект без прав увидит
ноль строк, а не сообщение об ошибке.)

Итак, один CLI позволяет выполнять запросы к SQL-таблице с политиками строк и столбцов
и к Git-нативной коллекции с помощью одной команды `query run`. В демонстрационном
проекте есть и четвёртый вариант: два общедоступных HTTP API (сведения о странах и
курсы валют), подключённых как коллекции DALgo тем же способом. В разделе
[HTTP-источники](/ru/docs/concepts/http-sources) приведён рабочий пример, включая
переключение между живыми данными и снимком, благодаря которому запросы работают и
без сети.
