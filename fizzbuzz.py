def generer_liste(n):
    resultat = []
    for i in range(1, n + 1):
        if i % 3 == 0 and i % 5 == 0:
            resultat.append("FizzBuzz")
        elif i % 3 == 0:
            resultat.append("Fizz")
        elif i % 5 == 0:
            resultat.append("Buzz")
        else:
            resultat.append(i)
    return resultat

nombre = int(input("choisir un nombre"))
print(generer_liste(nombre))