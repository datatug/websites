---
title: Политики доступа
description: Формат файлов политик, который команда datatug query run применяет перед чтением строк.
---

Команда `datatug query run` (см. [справочник CLI](/ru/docs/reference/cli#datatug-query-run))
применяет политики доступа до открытия сеанса базы данных. Для этого используется тот же
пакет `pkg/accesspolicies`, который `datatug-cli` подключает к команде и который построен
на пакете `access` DALgo (`github.com/dal-go/dalgo/access`). На этой странице описан
формат загружаемых файлов на примере политики демонстрационного проекта.

## Где хранятся политики

`query run` ищет документы политик в следующем порядке:

1. `--policies-dir <dir>` — явно указанный каталог, который должен существовать.
2. `$DATATUG_POLICIES_DIR` — явно указанный каталог, который должен существовать.
3. `~/.datatug/policies` — каталог по умолчанию; его отсутствие допустимо и означает «политик нет».

Все файлы `*.yaml`, `*.yml` и `*.json` непосредственно в этом каталоге загружаются в
алфавитном порядке по имени. Параметр `--policy <file>` добавляет ещё один документ
после файлов каталога. `--no-policies` полностью отключает поиск политик и запускает
команду без ограничений. Это явный и видимый отказ от политик, а не незаметное поведение.

Если политика не загружена и не указан `--no-policies`, команда `query run` отказывается запускаться:

```
no access policies loaded; pass --no-policies to run unrestricted
```

## Политика демонстрационного проекта

[`demo-project-1/policies/customers.yaml`](https://github.com/datatug/datatug-demo-project/blob/main/demo-project-1/policies/customers.yaml):

```yaml
apiVersion: dalgo.io/access/v1
kind: AccessPolicy
metadata:
  name: demo-project-1
default: deny
ruleSets:
  admin:
    - path: /**
      rules:
        - id: admin-full-access
          effect: allow
          operations: [readwrite]
    - opaqueQuery: true
      rules:
        - id: admin-native-sql
          effect: allow
          operations: [query]
  support:
    - path: /Customer
      rules:
        - id: customers-support
          effect: allow
          operations: [query]
          where:
            op: "=="
            left: { field: Country }
            right: { value: Canada }
          fields:
            - CustomerId
            - FirstName
            - LastName
            - Company
            - Address
            - City
            - State
            - Country
            - PostalCode
            - Phone
            - Fax
            - SupportRepId
bindings:
  roles:
    admin: [admin]
    support: [support]
```

Запустите команду: `datatug query run --db sqlite://chinook.sqlite --from Customer --policies-dir demo-project-1/policies --as <user> --role <role>`. Полное пошаговое руководство с параллельным сравнением ролей admin и support см. в разделе [Быстрый старт](/ru/docs/quickstart).

## Структура документа

Поля верхнего уровня (`github.com/dal-go/dalgo/access.Document`):

| Поле | Значение |
|---|---|
| `apiVersion` | `dalgo.io/access/v1` (пока единственная стабильная версия) |
| `kind` | `AccessPolicy` (описана на этой странице) или `AuditPolicy` |
| `metadata.name` | Имя политики — выводится в поясняющей строке `query run` в stderr |
| `default` | `deny` (или `allow`, хотя во всех примерах используется `deny`) — действие, если ни одно правило не совпало |
| `ruleSets` + `bindings` | **Набор политик субъекта**: именованные наборы правил (каждый — дерево областей, как в примере выше) и сведения о назначении наборов субъектам. Так устроена политика демонстрационного проекта. |
| `scopes` | Альтернатива `ruleSets`/`bindings`: одно безымянное дерево областей без привязки к субъекту — для вызывающей стороны, которая выбирает политику отдельно. В документе используется либо один вариант, либо другой, но не оба. |

В `bindings` сопоставляются имена наборов правил с `roles`, `groups`, `users` (каждый
имеет вид `name → [rule set, ...]`) и `everyone` (`[rule set, ...]`). Команда
`query run --as <user> --role <r> --group <g>` формирует субъект, относительно которого
проверяется доступ. Набор правил применяется, когда его привязка соответствует субъекту.

Каждая запись набора правил — это **область**, которая выбирает ровно один из двух типов
ресурса. Документ, где для одной области заданы и `path`, и `opaqueQuery`, отклоняется:

| Поле | Значение |
|---|---|
| `path` | **Структурированный** ресурс: путь, на который распространяется область, например `/Customer` (корневая коллекция) или `/**` (всё). Вложенные `scopes` дополняют путь родительской области. Каждый запрос на чтение `query run`, выполненный через `--from` или документ TugQL с `-f`/`--query`, структурирован: DALgo разбирает его, поэтому применяются условия строк и списки разрешённых полей. |
| `opaqueQuery` | **Непрозрачный** ресурс (`true`/`false`): необработанный текст запроса, например сохранённый запрос типа `SQL` (см. ниже раздел [Собственный SQL](#native-sql-the-opaquequery-resource)). Запись должна находиться непосредственно в наборе правил и не может быть вложена в область `path`. |
| `rules` | Правила, действующие в этой области. |

Каждое **правило** содержит:

| Поле | Значение |
|---|---|
| `id` | Имя правила — выводится в пояснении `query run` (например, `rule "support/customers-support"`) |
| `effect` | `allow` или `deny` |
| `operations` | Любые из `get`, `exists`, `query`, `insert`, `set`, `update`, `delete`, `truncate` или групповые сокращения `read`, `write`, `readwrite` |
| `where` | Необязательное поле только для разрешающих правил: условие строки в синтаксисе условий TugQL (`op` и `left`/`right` или группы `and`/`or` того же вида). Строки, не удовлетворяющие условию, не возвращаются. |
| `check` | Необязательное поле только для разрешающих правил: условие после записи (по умолчанию совпадает с `where`). Команда `query run` его не использует, так как работает только на чтение. |
| `fields` | Необязательное поле только для разрешающих правил: список полей, доступных для чтения. Все прочие поля удаляются из результата, а не просто очищаются. |

В сравнении `where` значения `left`/`right` задаются одним из вариантов: `field: <name>`,
`value: <literal>`, `values: [<literal>, ...]` (для `in`) или `param: <name>` (получается из
`--var` либо из `--as` через встроенную переменную `$currentUser`). Поддерживаются
операторы `==`, `in`, `>`, `>=`, `<`, `<=`.

Приоритет правил от наиболее конкретного к наименее конкретному: побеждает самое глубокое
совпадение пути. Среди правил на одной глубине безусловное правило (без `where`) сразу
определяет результат, а условия строк в правилах с `where` объединяются через OR.

<a id="what-query-run-reports"></a>

## Что сообщает `query run`

Если не передан параметр `-q/--quiet`, для каждой совпавшей политики запуск выводит в
stderr отдельную строку: имя файла политики, выбранное правило, применённое условие
строки (если есть), список разрешённых полей (если есть) и совпавший субъект. Это видно
на примере роли `support` выше. Такой журнал ограничений никогда не формируется молча и
всегда указывает конкретное правило.

<a id="native-sql-the-opaquequery-resource"></a>

## Собственный SQL: ресурс `opaqueQuery`

В спецификации [Phase 1 core-investigation-loop](https://github.com/datatug/datatug/blob/main/spec/features/core-investigation-loop/README.md)
(репозиторий-хаб `datatug/datatug`) зафиксировано намеренное ограничение: DALgo не может
переписывать текст SQL, который не разбирает. Поэтому сохранённые запросы проекта типа
`SQL` (файлы `<id>.query.sql` и `<id>.query.json`, например
`customers/customer-purchases-by-genre` из демонстрационного проекта) выполняются как
непрозрачный текст. Для них действует только политика **на уровне источника** — разрешить
или запретить весь ресурс собственного SQL. Условия строк и списки разрешённых полей к ним
не применяются, и результат прямо об этом сообщает. Поэтому `opaqueQuery` — отдельный тип
ресурса, не относящийся к областям `path` выше. Разрешение `admin` для `path: /**` ничего
не говорит о праве запускать собственный SQL: для этого нужна отдельная явная область
`opaqueQuery: true`, как в политике демонстрационного проекта выше.

Команда `datatug query run --project <dir> --query <id>` запускает сохранённый запрос
библиотеки проекта типа `SQL`, `TugQL`/`DTQL` или `HTTP` по его идентификатору, используя
базу выбранного окружения и тот же путь проверки политики. Параметры команды приведены в
[справочнике CLI](/ru/docs/reference/cli#running-a-saved-query-by-id). Тот же
`secureread.Executor` используется эндпоинтами `exec/run_query` и `exec/execute_commands`
команды `datatug serve`: проверка выполняется в одной точке, а не в трёх.

### Проверенный запуск

Сборка из основной ветки `datatug-cli` (`CGO_ENABLED=0 go build .`) проверялась на копии
`demo-project-1`, где каталог `chinook-local` окружения `local` указывает на настоящий
SQLite-файл. Результат для `admin` (роль связана с областью `opaqueQuery: true` выше):

```bash
$ datatug query run --project demo-project-1 --query customers/customer-purchases-by-genre \
  --env local --as boss --role admin --var CustomerId=5
row/column policies not applied to native SQL
$key  GenreName           TotalSpent          TracksPurchased
      Rock                14.85               15
      Metal               5.9399999999999995  6
      TV Shows            3.98                2
      Pop                 3.96                4
      Alternative & Punk  3.96                4
      Latin               2.9699999999999998  3
      Jazz                2.9699999999999998  3
      Drama               1.99                1
```

Для `support` разрешения `opaqueQuery` нет, поэтому доступ по-прежнему запрещён — так же, как и до исправления этой политики:

```bash
$ datatug query run --project demo-project-1 --query customers/customer-purchases-by-genre \
  --env local --as agent --role support --var CustomerId=5
Dalgo access denied: policy="demo-project-1" source="demo-project-1/policies/customers.yaml"
operation=query resource=opaque-query:SELECT
    g.Name AS GenreName, ...
: no matching allow rule.
```
(Код завершения 5 — `exitCodeAccessDenied`, такой же, как при любом другом отказе по политике, для структурированного или непрозрачного запроса. Текст SQL выше сокращён для удобства, его содержимое не изменялось.)

Строка `row/column policies not applied to native SQL` в запуске для `admin` прямо
сообщает об ограничении, описанном в начале раздела. Это тот же журнал ограничений,
который [описан выше](#what-query-run-reports) для структурированных запросов, но для
собственного SQL применяется одно более общее правило.
