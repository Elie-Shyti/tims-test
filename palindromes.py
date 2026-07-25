def verifier_palindrome(s):
    s = s.lower().replace(" ", "").replace(",", "").replace(":", "")
    return s == s[::-1]

texte = input("Entrez une chaene à verifier : ")
print(verifier_palindrome(texte))