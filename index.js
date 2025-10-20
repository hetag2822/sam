function task1() 
{
    let a = "Хетаг"
    let b = 18
    let isStudent = true    

    console.log(typeof a);  
    console.log(typeof b);     
    console.log(typeof isStudent); 
}

function task2()
{
    let a =250
    let b =100
    let month = 30
    let res =0

    res=(a+b)*month
    console.log(res)
}

function task3()
{
    let name = 'Хетаг'
    let age = '18'
    let message = "Привет, меня зовут " + name + ", мне " + age + " лет.";
    
    console.log(message);
}

function task4()
{
    let age = 19

    if (age > 18) 
        console.log(true);
    else if (age === 18) 
        console.log(true);
    else 
    console.log(false);
}

function task5()
{
    let a =prompt("Введите оценку oт 5 до 1 ")

    if(a === '5')
        console.log("Отлично")
    else if (a === '4')
        console.log("Хорошо")
    else if (a === "3")
        console.log("Удовлетворительно")
    else
        console.log("Попробуй снова")
} 

function task6()
{
    let cek = prompt("введите пароль")
    let pas = 1234567

    if(+cek === pas)
        console.log("пароль верен")
    else
        console.log("пароль не верен")
}

function task7()
{
    let isStudent = true

    if(isStudent === true)
        console.log('Скидка активирована')
    else
        console.log("Без скидки")
}

function task8()
{
    for(let i = 1;i<=10;i++)
        console.log(i)
}

function task9()
{
    let res =0
    for(let i=1;i<=100;i++)
        res +=i
    console.log(res)
}

function task10() 
{
    let a = Number(prompt("введите 1 число"));
    let b = Number(prompt("введите 2 число"));
    let um = a * b;
    let res = 0;

    res = a + '*' + b;

    console.log(res + ' = ' + um);

}

// function sayHello(name)
// {   
//     console.log("Привет "+name)
// }
// sayHello(prompt('имя введи'))

function sum(a,b)
{
    let res=0
    res=a + b
    console.log(res)
}

function age(age)
{
    if(age>=18)
        console.log(true)
    else
        console.log(false)
}


function calc(a, b, per) 
{ 
    if (per === "+")
        console.log(a + b)
    else if (per === "-")
        console.log(a - b)
    else if (per === '*')
        console.log(a * b)
    else if (per === '/') 
        console.log(a / b)
}
// calc(2,2,"*")

function film()
{    
    let mas =['Гарри Поттер и дары смерти','Детпул','Расоьаха','Первому игроку приготовиться','Назад в бущее']
    mas.push("ГОЛОС ")
    mas.shift()
    console.log(mas)

}



