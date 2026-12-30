#include <stdio.h>

int main(void) {
    int n;
    printf("Enter number of subjects: ");
    if (scanf("%d", &n) != 1 || n <= 0) return 1;

    float total = 0, mark;
    for (int i = 1; i <= n; i++) {
        printf("Subject %d mark: ", i);
        scanf("%f", &mark);
        total += mark;
    }

    float avg = total / n;
    printf("Total: %.2f | Average: %.2f\n", total, avg);
    if (avg >= 75) printf("Grade: A\n");
    else if (avg >= 65) printf("Grade: B\n");
    else if (avg >= 50) printf("Grade: C\n");
    else printf("Grade: F\n");

    return 0;
}
