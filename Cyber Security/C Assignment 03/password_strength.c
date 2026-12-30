#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char pwd[128];
    int hasUpper = 0, hasLower = 0, hasDigit = 0, hasSpecial = 0;

    printf("Enter password: ");
    if (!fgets(pwd, sizeof(pwd), stdin)) return 1;
    pwd[strcspn(pwd, "\n")] = '\0';

    int len = (int)strlen(pwd);
    for (int i = 0; i < len; i++) {
        if (isupper((unsigned char)pwd[i])) hasUpper = 1;
        else if (islower((unsigned char)pwd[i])) hasLower = 1;
        else if (isdigit((unsigned char)pwd[i])) hasDigit = 1;
        else hasSpecial = 1;
    }

    int score = (len >= 8) + hasUpper + hasLower + hasDigit + hasSpecial;
    if (score >= 5) printf("Strong password.\n");
    else if (score >= 3) printf("Moderate password.\n");
    else printf("Weak password.\n");

    return 0;
}
