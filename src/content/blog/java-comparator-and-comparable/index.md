---
title: "Comparator и Comparable в Java"
summary: "Рассмотрим данную тему, так как она нередко всплывает как на практике, так и на технических интервью."
date: "2022-03-14"
draft: false
tags:
- Java
---

## Немного из теории
1. Чтобы объекты нашего класса `E` можно было сравнить и сортировать, он должен имплементить интерфейс `Comparable`, который содержит метод `int compareTo(E other)`, для сравнения текущего объекта с объектом, переданным в качестве параметра.

2. Если в классе `E`, который мы хотим использовать не реализован интерфейс `Comparable`, или реализовал, но нас не устраивает его функциональность, то можем создать класс, реализующий `Comparator<E>`, определить метод `compare(E o1, E o2)`, позволяющий сравнивать между собой 2 объекта.

3. Методы `compareTo` и `compare` возвращают: - 0, если значения равны; - отрицательное значение (обычно -1), если первый объект меньше второго; - положительное значение (обычно 1), если первый объект больше второго.

## К примерам

**Пример 1.** Реализация `Comparator<Integer>`

Нередко в интернете (да и что греха таить в пулл реквестах на проектах) натыкаюсь на такой пример реализации:

```java
@Override
public int compare(Integer o1, Integer o2) {
    return o1 - o2;
}
```

На первый взгляд "не ну а чего такого-то?", но потом этим компоратором пытаемся отсортировать список, например: `[2, 2147483647, 35, null, -2147483648, 16]` и получаем:

- переполнение типа;
- `NullPointerException`;

Про NPE стоит однако отметить отдельно. В некоторых случаях известно и даже гарантировано, что значения не могут быть null, и проблем не возникнет. Но часто null значения допустимы по условиям задачи, и нужно предусматривать их обработку. Чаще всего null значения при сортировке выводят либо в начало списка либо в конец. Также иногда null значения можно смапить в число (например в 0), если это допустимо условиями задачи.

Перепишем компоратор, учитывая обработку null (пусть они всегда будут в конце списка) и заменив вычитание на сравнение:

```java
var source = Stream.of(13, 2, Integer.MAX_VALUE, 35, null, -3, null, 28, 2, Integer.MIN_VALUE, 16).toList();
System.out.println("Source: " + source);

Comparator<Integer> comparator = new Comparator<Integer>() {
    @Override
    public int compare(Integer o1, Integer o2) {
        int result;
        if (o1 == null && o2 == null) {
            result = 0;
        } else if (o1 == null) {
            result = 1;
        } else if (o2 == null) {
            result = -1;
        } else {
            result = Integer.compare(o1, o2);
        }
        return result;
    }
};
/*
    или Comparator<Integer> comparator = Comparator.nullsLast(Integer::compareTo);
    или Comparator<Integer> comparator = Comparator.nullsLast(Integer::compare);
*/

var sorted = sort(source, comparator);
System.out.println("Sorted: " + sorted);

var reversed = sort(source, comparator.reversed());
System.out.println("Reversed: " + reversed);
```

Проверяем:

```
Source: [13, 2, 2147483647, 35, null, -3, null, 28, 2, -2147483648, 16]
Sorted: [-2147483648, -3, 2, 2, 13, 16, 28, 35, 2147483647, null, null]
Reversed: [null, null, 2147483647, 35, 28, 16, 13, 2, 2, -3, -2147483648]
```

**Пример 2.** Сортировка по двум полям

Данный пример предлагаю реализовать через `Comparable`. Для нашего примера возьмем класс:

```java
public class Player {
    private String name;
    private Integer age;
}
```

Имплементим `Comparable<Player>` и реализуем метод compareTo так, чтобы сравнение было сначала по полю `name (ascending)`, затем по полю `age (descending)`:

```java
@Override
public int compareTo(Player other) {
    var result = compareByName(other);
    if (result == 0) {
        return compareByAge (other);
    } else {
        return result;
    }
}

private int compareByName (Player other) {
    if(this.name == null && other.name == null) {
        return 0;
    }
    if(this.name == null){
        return 1;
    }
    if(other.name == null) {
        return -1;
    }
    return this.name.compareTo(other.name);
}

private int compareByAge (Player other) {
    if(this.age == null && other.age == null) {
        return 0;
    }
    if(this.age == null) {
        return 1;
    }
    if(other.age == null) {
        return -1;
    }
    return other.age.compareTo(this.age);
}
```

Выполним сортировку:

```java
var source = Stream.of(
    new Player("Daniel", 20),
    new Player("Kyle", 18),
    new Player("Jack", 21),
    new Player("Daniel", 16),
    new Player("Oscar", 22),
    new Player("James", 22),
    new Player("Damian", 34),
    new Player("Robert", 32),
    new Player("James", null),
    new Player("Kyle", 28),
    new Player(null, 25),
    new Player("James", 25)
).toList();
System.out.println("Source:\n");
source.forEach(System.out::println);
var result = source.stream().sorted().collect(Collectors.toList());
System.out.println("\nSorted:\n");
result.forEach(System.out::println);
```

Результат:

```
Source:

Daniel 20
Kyle 18
Jack 21.
Daniel 16
Oscar 22
James 22
Damian 34
Robert 32
James null
Kyle 28
null 25
James 25

Sorted:

Damian 34
Daniel 20
Daniel 16
Jack 21
James 25
James 22
James null
Kyle 28
Kyle 18
Oscar 22
Robert 32
null 25
```