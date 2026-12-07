// 정리(강의) — 교안 문장 그대로 + 예제 · 실습 코드와 실행 결과
const escN = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const C = (code, out) => `<pre class="code">${escN(code)}</pre>` + (out ? `<pre class="out">${escN(out)}</pre>` : "");
const NOTES = [
{ c: '11', title: '11장 문자와 문자열 (10주차)', body: `
<h3>문자 vs 문자열</h3>
<ul>
<li><b>문자</b>: 하나의 문자, char형, <b>1바이트</b>. 문자 'H'는 1바이트</li>
<li><b>문자열</b>: 문자들의 집합. <b>공식적인 자료형이 별도로 없음 → char형 배열</b>로 처리. 큰따옴표(" ")로 감싸며 맨 끝에 <b>널 문자</b>가 추가. 문자열 "H"는 <b>2바이트</b></li>
<li><b>널 문자 '\\0'</b> = 아스키 코드값 0. 역할 ① <b>문자열 종료 신호</b> ② <b>메모리 안전성</b>(길이를 정확히 알아 버퍼 오버플로 방지)</li>
</ul>
<h3>문자열 초기화 4가지</h3>
${C(String.raw`char str[] = "String";                          // 문자열 리터럴 (컴파일러가 \0 자동 추가)
char str[7] = {'S','t','r','i','n','g','\0'};   // 문자 배열로 명시적 초기화
char str[15] = "String literal";                // 명시적 크기 + 리터럴 (크기 ≥ 길이)
char str[6]; strcpy(str, "World");              // 복사 함수 (널 문자까지 복사)`)}
<h3>문자열 상수와 포인터 (표 11-1)</h3>
<table><tr><th></th><th>char *string = "Hello"</th><th>char array[] = "Array"</th></tr>
<tr><td>유형</td><td>포인터</td><td>배열</td></tr>
<tr><td>저장 위치</td><td>읽기 전용 메모리 영역</td><td>스택</td></tr>
<tr><td>변경 가능성</td><td>문자열 자체는 변경 불가</td><td>문자열 내용 변경 가능</td></tr>
<tr><td>용도</td><td>다른 문자열 주소로 변경 가능, 원래 문자열은 변경 불가</td><td>내용을 자유롭게 변경</td></tr>
<tr><td>주의</td><td>포인터를 바꾸면 원래 문자열에 다시 접근 불가</td><td>크기는 선언 시 고정, 배열명은 다른 주소로 변경 불가</td></tr></table>
<p>문자열 상수를 변경하려 하면 <b>실행 시간 오류</b>.</p>
${C(String.raw`char* pstr = "Today is a good day";
int length = 0;
while (pstr[length] != '\0') length++;
printf("문자열의 길이: %d\n", length);`, '문자열의 길이: 19')}
<h3>문자 입출력</h3>
<ul>
<li><b>getchar()</b> 표준입력에서 한 문자 / <b>putchar()</b> 표준출력으로 한 문자. 입력은 <b>입력 버퍼</b>에 임시 저장</li>
<li>getchar() 반환형이 <b>int</b>인 이유: <b>EOF(-1)</b>를 unsigned char 범위 값과 안전하게 구별. EOF 입력 = <b>Ctrl+Z</b></li>
<li><b>_getch()</b>: 즉시 반환, <b>화면에 표시 안 됨</b>(비밀번호). <b>_putch()</b>: 버퍼링 없이 즉시 출력. 헤더 <b>&lt;conio.h&gt;</b></li>
</ul>
<h3>문자 처리 함수 &lt;ctype.h&gt; (표 11-2)</h3>
<p>isalpha 알파벳 · isupper 대문자 · islower 소문자 · isdigit 숫자 · isalnum 알파벳 또는 숫자 · isxdigit 16진수(0~9,a~f,A~F) · ispunct 구두점(알파벳·숫자·공백 아닌 프린터블) · isprint 출력 가능 · iscntrl 제어 문자(줄 바꿈, 탭) · isascii 아스키<br>toupper 대문자로 · tolower 소문자로 · toascii 아스키코드로</p>
${C(String.raw`char ch = 'M';   // 실습 11-7
printf("알파벳 여부: %s\n", isalpha(ch) ? "예" : "아니요");`, '알파벳 예 · 대문자 예 · 소문자 아니요 · 숫자 아니요 · 알파벳또는숫자 예\n16진수 아니요 · 구두점 아니요 · 인쇄 가능 예 · 제어 아니요 · 아스키 예')}
${C(String.raw`char ch = 'a';   // 예제 11-8
printf("%c\n", toupper(ch));            // A
printf("%c\n", tolower(toupper(ch)));   // a
printf("%d\n", toascii(ch));            // 97`)}
<h3>문자열 입출력</h3>
<ul>
<li><b>gets()</b>: 줄 바꿈(\\n)을 만날 때까지 읽고, \\n 대신 <b>널 문자</b>를 추가</li>
<li><b>puts()</b>: 출력 후 <b>자동 줄 바꿈</b>, 형식 지정자를 해석하지 않아 % 있어도 문제없음</li>
<li><b>fgets(str, sizeof(str), stdin)</b>: 안전한 입력. <b>줄 바꿈 문자도 함께 저장</b> → <code>str[strcspn(str, "\\n")] = 0;</code> 으로 제거</li>
<li><b>fputs(str, stdout)</b>: 널 문자 전까지 출력, <b>자동 줄 바꿈 안 함</b></li>
</ul>
<h3>문자열 처리 함수 &lt;string.h&gt; (표 11-4)</h3>
<table><tr><th>함수</th><th>설명</th></tr>
<tr><td>strlen(s)</td><td>길이 (널 문자 제외). "backspace" → 9</td></tr>
<tr><td>strcpy(s1,s2) / strncpy(s1,s2,n)</td><td>복사 / 최대 n개 복사. strncpy(str1,"backspace",3) → "bac"</td></tr>
<tr><td>strcmp / strncmp</td><td>같으면 0, s1이 크면 양수, 작으면 음수. "Apple" vs "Banana" → 음수</td></tr>
<tr><td>strcat / strncat</td><td>s1 끝에 연결 (s1의 널 문자 덮어씀). "Hello, "+"World!" → "Hello, World!" / n=3 → "Hello, Wor"</td></tr>
<tr><td>strchr(s,ch)</td><td>ch 첫 위치 반환, 못 찾으면 NULL</td></tr>
<tr><td>strstr(s1,s2)</td><td>부분 문자열 s2가 시작하는 첫 위치</td></tr>
<tr><td>strtok(s, delim)</td><td>구분자로 토큰 분리. 두 번째부터 strtok(NULL, delim)</td></tr></table>
<h4>실습 11-12 (github week10/11-12.c)</h4>
${C(String.raw`char str1[20] = "Back"; char str2[20] = "Space"; char str3[20];
char ch = 'p'; int n = 3;
strlen(str1)                 → 4
strcpy(str3, str1)           → str3 = "Back"
strncpy(str3, str2, n); str3[n] = '\0';   → "Spa"   (strncpy는 널 문자 안 붙임!)
strcmp(str1, str2)           → -1 (음수: B가 S보다 먼저)
strncmp(str1, str2, n)       → -1
strcat(str1, str2)           → str1 = "BackSpace"
strncat(str3, str1, n)       → str3 = "SpaBac"
strchr(str1, 'p')            → "pace"
strstr(str1, str2)           → "Space"`)}
${C(String.raw`char str[] = "Hello, World! Welcome to C programming.";   // 예제 11-13
const char delim[] = " ,.!";
char* token = strtok(str, delim);
while (token != NULL) {
    printf("%s\n", token);
    token = strtok(NULL, delim);
}`, 'Hello\nWorld\nWelcome\nto\nC\nprogramming')}
`},
{ c: '13', title: '13장 구조체 · 공용체 · 열거형 (10~11주차)', body: `
<h3>구조체 개념</h3>
<ul><li>사용자 정의 자료형. <b>서로 다른 자료형</b>의 데이터를 하나로 묶는 복합 데이터 형식 (배열은 같은 자료형의 집합)</li>
<li>구조체에서 사용되는 각각의 변수 = <b>필드</b> 또는 <b>멤버</b></li>
<li>기본 자료형: 값을 직접 처리 / <b>파생 자료형</b>: 기본 자료형을 기반으로 더 복잡한 구조</li></ul>
${C(String.raw`struct Student {          // struct 키워드
    char name[50];
    int id;
    float gradePoints;
};                         // 세미콜론!
struct Student student1;                               // 변수 선언
struct Student student2 = {"Moon", 20240001, 88.5};   // 초기화: 정의한 순서대로, 순서 바꾸거나 누락 불가

strcpy(student1.name, "Moon");   // 점(.) 연산자: 직접 접근
student1.id = 20240001;

struct Student *ptr = &student1;
strcpy(ptr->name, "Moon");       // 화살표(->) 연산자: 포인터를 통해 접근
ptr->id = 20240001;`)}
<h3>구조체를 멤버로 가진 구조체 · 중첩</h3>
${C(String.raw`struct Date { int year; int month; int day; };
struct Person { char name[50]; struct Date birthdate; };   // 구조체 안에 구조체
p1.birthdate.year = 2024;

struct Address { char street[100]; char city[50]; char state[50]; int zipCode; };
struct Employee { char name[50]; struct Address *address; };   // 포인터로 참조
struct Employee emp; struct Address addr;
emp.address = &addr;                        // 먼저 addr의 주소 할당
strcpy(emp.address->street, "서울시");      // 포인터 멤버는 ->
emp.address->zipCode = 123456;
scanf("%d", &emp.address->zipCode);         // 실습 13-3`)}
<p><b>하나 더 알기</b>: 중첩 구조체는 DATE, TIME을 각각 <code>typedef struct {...} DATE;</code>로 정의하고 STAMP 안에서 <code>DATE date; TIME time;</code>으로 쓰는 방식을 선호.</p>
<h3>구조체 변수의 대입</h3>
<ul><li>같은 자료형 구조체끼리 대입 가능: <code>person2 = person1;</code></li>
<li><b>전체 복사</b>: 구조체 전체를 한 번에 복사 · <b>깊은 복사</b>: 기본 자료형 멤버(int, float, char 배열) · <b>얕은 복사</b>: 포인터 멤버는 주소만 복사, 가리키는 데이터는 복사 안 됨</li></ul>
<h3>구조체 배열</h3>
${C(String.raw`struct Person { char name[50]; int age; };
struct Person people[5];                 // 자동 초기화 X (정의되지 않은 값)
struct Person people[5] = {0};           // 0으로 초기화
struct Person people[5] = { {"Moon",25}, {"Yun",22}, {"Jang",23}, {"Kim",21}, {"Lee",26} };
strcpy(people[3].name, "Moon");  people[3].age = 21;
scanf("%49s", people[i].name);  scanf("%d", &people[i].age);   // 예제 13-5`)}
<h3>구조체 포인터</h3>
<ul><li><b>(*p).name</b> = <b>p-&gt;name</b>: p가 가리키는 구조체의 멤버 name</li>
<li><b>*p.name</b>: 구조체 p의 멤버 name이 가리키는 내용 = *(p.name)</li>
<li><b>*p-&gt;name</b>: 우선순위에 의해 *(p-&gt;name)</li>
<li>포인터로 전달하면 메모리 사용을 줄이고 함수 안에서 직접 수정 가능</li></ul>
${C(String.raw`struct Person* people;    // 예제 13-7 (헤더 <stdlib.h>)
people = (struct Person*)malloc(5 * sizeof(struct Person));
if (people == '\0') { printf("Memory allocation failed.\n"); return 1; }
...
free(people);`)}
<h3>구조체와 함수 — 값 전달 vs 포인터 전달</h3>
<p>구조체를 인수 · 반환값으로 쓰면 <b>값에 의한 호출</b> → 모든 값이 복사. 원본은 안 바뀌지만 크면 메모리 · 성능에 영향.</p>
${C(String.raw`void updateAge(struct Person p) { strcpy(p.name, "Yun"); p.age = 22; }    // 13-8 복사본
printPerson(p1); updateAge(p1); printPerson(p1);`, 'Name: Moon, Age: 25\nName: Moon, Age: 25')}
${C(String.raw`void updateAge(struct Person* p) { strcpy(p->name, "Yun"); p->age = 22; }  // 13-9 포인터
printPerson(&p1); updateAge(&p1); printPerson(&p1);`, 'Name: Moon, Age: 25\nName: Yun, Age: 22')}
<h3>공용체 union</h3>
<ul><li>각기 다른 자료형을 <b>하나의 메모리 위치</b>에 저장. 모든 멤버의 <b>시작 주소가 동일</b></li>
<li><b>한 번에 하나의 멤버만</b> 사용, 새 값이 이전 값을 <b>덮어씀</b> → 가장 최근에 저장된 멤버만 유효</li>
<li>선언 형식은 구조체와 같고 struct 대신 <b>union</b>. 크기 = 가장 큰 멤버</li></ul>
${C(String.raw`union UNDATA { short num; char chAry[2]; };     // 예제 13-10
union UNDATA ud;  ud.num = 16706;                // 16706 = 0x4142
printf("Short: %hd\n", ud.num);
printf("Ch[0]: %c\n", ud.chAry[0]);
printf("Ch[1]: %c\n", ud.chAry[1]);`, 'Short: 16706\nCh[0]: B\nCh[1]: A')}
<h3>열거형 enum</h3>
<ul><li><b>열거형 상수들의 집합</b>을 정의. <b>enum</b> 키워드. 값을 안 정하면 <b>0부터</b> 1씩</li></ul>
${C(String.raw`enum TrafficLight { Red, Yellow, Green };   // 0, 1, 2
enum TrafficLight signal;
signal = Green;
printf("%d\n", signal);        // 2
switch (signal) { case Red: printf("Stop\n"); break; case Yellow: printf("Caution\n"); break;
                  case Green: printf("Go\n"); break; default: printf("Unknown signal\n"); }`, '2\nGo')}
`},
{ c: '14', title: '14장 파일 입출력 (12주차)', body: `
<h3>파일 처리 흐름</h3>
<ul><li>파일을 연다 = 파일과 연결된 <b>비트 스트림</b>을 만드는 것. <b>열기 → 읽기/쓰기 → 닫기</b></li>
<li><code>FILE *fp;</code> — FILE은 &lt;stdio.h&gt;에 정의된 구조체 (대문자 = 표준 라이브러리 형식)</li>
<li><b>fopen(파일명, 모드)</b>: 실패하면 <b>NULL</b> / <b>fclose(fp)</b>: 버퍼 정리, 접근 종료, 리소스 해제 → 데이터 손실 방지</li></ul>
<table><tr><th>모드</th><th>설명</th><th>특징</th></tr>
<tr><td>r</td><td>읽기 전용, 파일 없으면 NULL</td><td>쓰기 불가</td></tr>
<tr><td>w</td><td>쓰기 전용, 없으면 새로 생성, 있으면 기존 내용 모두 삭제</td><td>읽기 불가</td></tr>
<tr><td>a</td><td>추가, 없으면 생성, 있으면 끝에 추가</td><td>읽기 불가</td></tr>
<tr><td>r+</td><td>기존 파일 읽기·쓰기, 없으면 NULL</td><td>읽기, 쓰기 가능</td></tr>
<tr><td>w+</td><td>무조건 새 파일 생성 후 읽기·쓰기</td><td>읽기, 쓰기 가능</td></tr>
<tr><td>a+</td><td>기존 파일 끝에서부터 읽기·쓰기, 없으면 생성</td><td>이전 부분은 쓰기 불가</td></tr></table>
<p>이진 모드: <b>rb, wb, ab</b>(읽기 전용, 쓰기 전용, 추가 전용) · <b>r+b, w+b, a+b</b>(읽기/쓰기)</p>
${C(String.raw`FILE* filePtr;                                   // 예제 14-1 (실습 week12/14-1.c)
char filename[] = "example.txt";
filePtr = fopen(filename, "w");
if (filePtr == NULL) { printf("파일을 열 수 없습니다: %s\n", filename); return 1; }
fprintf(filePtr, "Hello, world!\n");
fclose(filePtr);

filePtr = fopen(filename, "r");                   // 예제 14-2
if (fgets(buffer, 100, filePtr) != NULL)
    printf("example.txt 파일에서 읽은 내용: %s", buffer);`, 'example.txt 파일에서 읽은 내용: Hello, world!')}
<h3>문자 단위: fgetc / fputc</h3>
<ul><li><b>fgetc(fp)</b>: 1바이트씩 읽어 <b>int형</b>으로 반환, 오류나 파일 끝이면 <b>EOF</b></li>
<li><b>fputc(ch, fp)</b>: 문자 ch를 기록, 성공하면 기록한 문자를 int로 반환</li></ul>
${C(String.raw`fputc(ch1, file); fputc(ch2, file);     // 14-3: 'A', 'B' 쓰기
ch1 = fgetc(file); ch2 = fgetc(file);   // 14-4
if (ch1 != EOF && ch2 != EOF) printf("... '%c', '%c'를 성공적으로 읽었습니다.\n", ch1, ch2);`)}
<h3>문자열 단위: fgets / fputs</h3>
<ul><li><b>fgets</b>: \\n은 그대로 읽어 들이고 <b>\\0이 자동으로 추가</b> / <b>fputs</b>: <b>\\0이 자동으로 제거된 후</b> 기록</li>
<li>"Hello\\nWorld\\nGood Job\\n" 파일에 fgets(str,10,fp) 4번 → "Hello\\n", "World\\n", "Good Job\\n", 4번째는 입력 안 됨(EOF)</li></ul>
${C(String.raw`fprintf(file, "%s", str1);   // 실습 14-5: str1 "C language", str2 "Text File!!!"
fprintf(file, "%s", str2);   // 사이에 공백 없음 → 파일엔 "C languageText File!!!"
fgets(str1, sizeof(str1), file);   // 14-6: 한 줄로 읽힘`)}
<h3>서식화: fscanf / fprintf</h3>
<ul><li><b>fscanf</b>: 읽어 들인 <b>항목 수</b>를 정수로 반환 / <b>fprintf</b>: 파일에 저장된 <b>바이트 수</b> 반환</li></ul>
${C(String.raw`fprintf(file, "%d %d\n", 1, 30);                 // 14-7
while (fscanf(file, "%d %d", &id, &age) != EOF)   // 14-8
    printf("직원 ID: %d, 나이: %d\n", id, age);`, '직원 ID: 1, 나이: 30\n직원 ID: 2, 나이: 35\n직원 ID: 3, 나이: 40')}
<h4>실습: 구조체 + 파일 학생 성적 (week12/student.c)</h4>
${C(String.raw`struct Student { char name[50]; int score; };
// ① 학생 수 입력 → students.txt(w)에 fprintf(fp, "%s %d\n", s.name, s.score); count회 → fclose
// ② students.txt(r), pass.txt(w), fail.txt(w) 열기 (하나라도 NULL이면 열린 것 닫고 return 1)
while (fscanf(fp, "%49s %d", s.name, &s.score) == 2) {   // 이름과 점수 모두 읽음
    if (s.score >= 80) fprintf(pass, "%s %d\n", s.name, s.score);
    else               fprintf(fail, "%s %d\n", s.name, s.score);
}
fclose(fp); fclose(pass); fclose(fail);`)}
<h3>이진 파일: fread / fwrite</h3>
<ul><li>이미지, 오디오, 비디오, 실행 파일, 데이터베이스, 객체 파일 등 문자 이외의 데이터</li>
<li>단점: 가독성 부족, 플랫폼 의존성, 디버깅 어려움, 파일 형식 복잡성, 데이터 손상 위험, 보안 위험</li>
<li><b>fread</b>: 실제로 읽은 데이터 블록 개수 반환 / <b>fwrite</b>: 기록한 블록 개수 반환</li></ul>
${C(String.raw`typedef struct { int id, age; } Employee;
Employee employees[3] = { {1,30}, {2,35}, {3,40} };
FILE* file = fopen("employees.bin", "wb");
fwrite(employees, sizeof(Employee), 3, file);        // 구조체 크기, 개수 3

file = fopen("employees.bin", "rb");
size_t result = fread(employees, sizeof(Employee), 3, file);
if (result != 3) { printf("파일에서 데이터를 읽는 데 실패했습니다.\n"); ... }`)}
`},
{ c: '15', title: '15장 전처리기 (12주차)', body: `
<h3>전처리기</h3>
<p>컴파일 과정에서 소스 코드가 <b>실제 컴파일되기 전에 실행</b>되는 프로그램. 지시문(directive)을 찾아 처리, 보통 <b>#</b>으로 시작. (#include, #pragma 등)</p>
<ul><li>매크로 치환 #define · 파일 포함 #include · 조건부 컴파일 #if #ifdef #ifndef #else #elif #endif · 오류 지시문 #error · 기타 #pragma</li></ul>
<table><tr><th>지시문</th><th>설명</th></tr>
<tr><td>#define / #undef</td><td>매크로 정의 / 해제</td></tr><tr><td>#include</td><td>다른 파일 내용 포함</td></tr>
<tr><td>#if</td><td>조건이 참이면 컴파일</td></tr><tr><td>#ifdef / #ifndef</td><td>매크로가 정의되어 있으면 / 없으면 컴파일</td></tr>
<tr><td>#else / #elif</td><td>앞 조건이 거짓일 때 / 이전 거짓이고 현재 참일 때</td></tr><tr><td>#endif</td><td>조건부 컴파일의 끝</td></tr>
<tr><td>#error</td><td>컴파일 시 오류 메시지 출력</td></tr><tr><td>#line</td><td>현재 줄 번호와 파일명 변경</td></tr><tr><td>#pragma</td><td>컴파일러에 특별한 지시 (#pragma warning(disable:4996))</td></tr></table>
<h3>단순 매크로 · 매크로 함수</h3>
${C(String.raw`#define PI 3.14159          // 상숫값 표현 (주로 대문자)
#define MAX_SIZE 100
#define ADD(a,b) (a + b)
#define MUL(a,b) (a * b)
#define MAX(a,b) (((a)>(b)) ? (a) : (b))
#define MIN(a,b) (((a)<(b)) ? (a) : (b))
#define ABS(x) (((x)>0) ? (x) : -(x))
#define SQUARE(x) ((x) * (x))
#define ERROR(msg) printf("%s\n",msg)`, 'x=30, y=20 → ADD 50 · MUL 600 · MAX 30 · MIN 20 · ABS 30, 20 · SQUARE 900, 400')}
<ul><li>매크로 함수 = 함수명 + 인자 리스트 + 함수의 내용. 인자는 <b>텍스트로 치환</b></li>
<li>장점: 일반 함수보다 실행 속도 조금 빠름, 매개변수 · 반환값 <b>자료형 정의 불필요</b> · 단점: 많이 쓰면 컴파일 속도 느려짐 · 3~4행 이하 간단한 함수에 적합</li>
<li>괄호 함정: <code>#define SQ(x) x*x</code> → SQ(2+3) = 2+3*2+3 = <b>11</b></li></ul>
<p>예제 15-1 임금: MAX_RATE 5.4, MID_RATE 3.2, MIN_RATE 1.3, PAY_HOUR 9600. 40시간 초과 / 20시간 초과 / 그 외. 8시간 → <b>99840.00</b>원, 20시간 → <b>249600.00</b>원.</p>
<h3>조건부 컴파일</h3>
${C(String.raw`#define PRINT_CHARS             // 정의하거나 주석 처리
#ifdef PRINT_CHARS
    printTwoChars(a, b);        // 정의되어 있으면 컴파일
#else
    printf("문자 출력 기능이 비활성화되어 있습니다.\n");
#endif

#define ENABLE_SQUARE_FUNCTION 1  // 1 활성화, 0 비활성화
#if ENABLE_SQUARE_FUNCTION
    ...
#endif

#if DEBUG == 10 || DEBUG == 20    // 확인문제
    printf("C Compile\n");
#endif

#undef PI                         // 이후 PI 사용 → 컴파일 오류
#error "이 코드는 여기서 중단됩니다."   // 컴파일 오류 발생
#line 100 "newfile.c"             // 다음 줄부터 100번, 파일명 newfile.c`)}
<h3>시스템 내장 매크로</h3>
<p>컴파일러가 자동으로 정의. <b>__DATE__</b>(날짜) · <b>__TIME__</b>(시간) · <b>__TIMESTAMP__</b>(날짜와 시간) · <b>__FILE__</b>(파일명) · <b>__LINE__</b>(행 번호) · <b>__STDC__</b>(ANSI 표준). 오류 메시지에 __FILE__, __LINE__ → 위치 파악.</p>
<h3>분할 컴파일</h3>
${C(String.raw`// math_functions.h  — 함수 선언
#pragma once              // 헤더가 한 번만 포함 (VS 2022 자동 생성)
int add(int a, int b);
int subtract(int a, int b);

// math_functions.c  — 함수 정의
#include "math_functions.h"
int add(int a, int b) { return a + b; }

// main.c  — 실행 부분
#include "math_functions.h"
printf("10 + 5 = %d\n", add(10, 5));

// 헤더 가드
#ifndef MATH_FUNCTIONS_H
#define MATH_FUNCTIONS_H
...
#endif`, '10 + 5 = 15\n10 - 5 = 5')}
<p>구성 요소: <b>헤더 파일(.h), 소스 파일(.c), 링커</b>. 각각 컴파일한 오브젝트 파일들을 연결해 하나의 실행 파일.</p>
`},
{ c: 'w13', title: '13주차 배열 · 포인터 · 문자열 응용 (실습)', body: `
<h3>배열 변수 != 포인터 (실습 13-1)</h3>
${C(String.raw`void test(int arr[], int *ptr) {
    printf("arr[0] = %d\n", arr[0]);   // 10
    printf("ptr[0] = %d\n", ptr[0]);   // 10
    arr++;   // 가능: 함수 매개변수 arr은 포인터
    ptr++;   // 가능: 포인터 변수
    printf("arr++ 이후: %d\n", arr[0]);   // 20
    printf("ptr++ 이후: %d\n", ptr[0]);   // 20
}
int main(void) {
    int a[3] = {10, 20, 30};
    int *p = a;
    p++;          // 가능: 다음 요소를 가리킴
    // a++;       // 오류: 배열 이름은 변경 불가능
    printf("p++ 이후 : %d\n", p[0]);   // 20
    printf("a[0] = %d\n", a[0]);       // 10
    p = a;
    test(a, p);
    printf("a[0] = %d\n", a[0]);       // 10  (함수 안 ++는 복사본만 바뀜)
    printf("p[0] = %d\n", p[0]);       // 10
}`)}
<p><b>&amp;s == s</b> (배열) · <b>&amp;t != t</b> (포인터)</p>
<h3>포인터형을 지정하는 이유</h3>
${C(String.raw`int nums[] = {1,2,3};
printf("nums의 주소는 %p 입니다\n", nums);       // ...f0c
printf("nums + 1 주소는 %p 입니다\n", nums + 1); // ...f10`, '0x10(16) - 0xc(12) = 4 바이트 → int 크기만큼 이동')}
<h3>배열 주소 표현</h3>
${C(String.raw`int test[] = {1,2,3,4};
printf("test %i", 2[test]);    // test[2] == *(test + 2) == *(2 + test) == 2[test]`, 'test 3')}
<h3>scanf 주의 · fgets</h3>
${C(String.raw`char food[5];
scanf("%s", food);                    // 길게 입력 → 버퍼 오버플로 → 세그멘테이션 장애 혹은 어보트 트랩
fgets(food, sizeof(food), stdin);     // 버퍼 크기는 종료 문자(\0)도 포함 → 최대 4글자`)}
<p>※ food가 <b>포인터 변수</b>라면 sizeof는 단지 <b>포인터 크기</b>를 반환.</p>
<h3>문자열 응용 find_track (실습 13-5)</h3>
${C(String.raw`char tracks[][80] = {
    "I left my heart in Harvard Med School",
    "Newark, Newark - a wonderful town",
    "Dancing with a Dork",
    "From here to maternity",
    "The girl from Iwo Jima",
};
void find_track(char search_for[]) {
    int i;
    for (i = 0; i < 5; i++) {
        if (strstr(tracks[i], search_for))
            printf("노래 %i: '%s'\n", i, tracks[i]);
    }
}
int main() {
    char search_for[80];
    printf("검색할 내용: ");
    scanf("%79s", search_for);
    search_for[strlen(search_for) - 1] = '\0';   // fgets의 \n 지우는 용도 (scanf와 쓰면 마지막 글자가 잘림)
    find_track(search_for);
}`)}
<h3>print_reverse (실습)</h3>
${C(String.raw`void print_reverse(char *s) {
    size_t len = strlen(s);
    char *t = s + len - 1;     // 마지막 글자
    while (t >= s) {
        printf("%c", *t);
        t = t - 1;
    }
    puts("");
}`, 'hello → olleh')}
`},
{ c: 'w14', title: '14주차 작은 도구 · 여러 파일 출력 (실습)', body: `
<h3>geo2json.c — CSV를 JSON으로</h3>
${C(String.raw`float latitude; float longitude; char info[80]; int started = 0;
puts("[");
while (scanf("%f,%f,%79[^\r\n]", &latitude, &longitude, info) == 3) {
    if (started)
        printf(",\n");        // 두 번째 데이터부터 앞에 쉼표
    else
        started = 1;
    printf("{\"latitude\": %f, \"longitude\": %f, \"info\": \"%s\"}",
           latitude, longitude, info);
}
puts("\n]");`)}
<p><b>%79[^\\n]</b>: 줄 바꿈이 아닌 문자를 최대 79개 읽음 (info[80]의 \\0 자리). scanf가 3개를 다 읽은 동안 반복.</p>
<h3>geo2json2.c — 필터 (특정 지역만)</h3>
${C(String.raw`while (scanf("%f,%f,%79[^\r\n]", &latitude, &longitude, info) == 3) {
    if ((latitude > 26) && (latitude < 34))
        if ((longitude > -76) && (longitude < -64))
            printf("%f,%f,%s\n", latitude, longitude, info);
}`)}
<h3>작은 도구를 만드는 이유</h3>
<ul><li>하나의 프로그램은 하나의 역할에 집중한다</li><li>기존 프로그램을 수정하지 않고 기능을 확장할 수 있다</li><li>각각의 프로그램을 독립적으로 테스트할 수 있다</li><li>작은 프로그램을 재사용하고 조합할 수 있다</li><li>파이프를 이용하여 프로그램 간 데이터를 전달할 수 있다</li></ul>
${C('(./geo2json2 | ./geo2json) < gpsdata.csv > output.json', '앞 프로그램의 출력이 뒤 프로그램의 입력으로 전달됨 ( | 파이프, < 입력, > 출력 )')}
<h3>둘 이상의 파일에 출력 — categorize.c (실습)</h3>
${C(String.raw`int main(int argc, char* args[]) {
    char line[80];
    if (argc != 6) {
        fprintf(stderr, "You need to give 5 arguments\n");
        return 1;
    }
    FILE* in = fopen("gpsdata.data", "r");
    FILE* file1 = fopen(args[2], "w");
    FILE* file2 = fopen(args[4], "w");
    FILE* file3 = fopen(args[5], "w");
    while (fscanf(in, "%79[^\n]\n", line) == 1) {
        if (strstr(line, args[1]))
            fprintf(file1, "%s\n", line);
        else if (strstr(line, args[3]))
            fprintf(file2, "%s\n", line);
        else
            fprintf(file3, "%s\n", line);
    }
    fclose(file1); fclose(file2); fclose(file3);
    return 0;
}`, '$ ./categorize UFO aliens.csv Elvis elvises.csv the_rest.csv\nargc = 6\nargs[0] ./categorize  args[1] UFO  args[2] aliens.csv\nargs[3] Elvis  args[4] elvises.csv  args[5] the_rest.csv')}
`},
{ c: 'cpp', title: 'C++ 기초 · 클래스와 객체 (14주차 · 명품C++ 3장)', body: `
<h3>C++ 기본</h3>
${C(String.raw`#include <iostream>
using namespace std;
int main(void) {
    std::cout << "Hello C++" << std::endl;
    cout << "Hello C++" << endl;
    cout << "Hello\n";
    cout << "Hello C++\n" << "Hello world\n";
    return 0;
}`, '$ g++ -o testcpp testcpp.cpp && ./testcpp')}
${C(String.raw`namespace A { void print() { std::cout << "A의 함수"; } }
namespace B { void print() { std::cout << "B의 함수"; } }
int main() { A::print(); B::print(); return 0; }`, 'A의 함수B의 함수')}
<h3>객체 · 클래스</h3>
<ul><li><b>캡슐화</b>: 객체를 캡슐로 싸서 내부를 보호하고 볼 수 없게 함. 목적: 데이터 <b>보안, 보호, 외부 접근 제한</b>. 일부는 인터페이스로 공개</li>
<li>객체 = <b>상태(state) + 행동(behavior)</b> = 멤버 변수 + 멤버 함수</li>
<li><b>클래스</b>: 객체를 만들어내기 위한 <b>설계도, 틀</b> (객체도 실체도 아님) / <b>객체</b>: 메모리에 생성, <b>실체(instance)</b>. 한 클래스에서 여러 객체, 서로 별도 공간</li>
<li>클래스 = <b>선언부</b>(class 키워드, 멤버 선언, 멤버 함수는 원형, <b>세미콜론</b>으로 끝) + <b>구현부</b>(멤버 함수 구현)</li>
<li>접근 지정자 <b>private, public, protected</b> — <b>디폴트는 private</b>. 선언부 안에서 멤버 변수 초기화 불가(교안)</li>
<li>분리 이유: 클래스를 다른 파일에서 활용하기 위함</li></ul>
${C(String.raw`class Circle {
public:
    int radius;          // 멤버 변수
    double getArea();    // 멤버 함수
};                        // 세미콜론
double Circle::getArea() {     // 리턴타입 클래스이름 ::(범위 지정 연산자) 함수명
    return 3.14*radius*radius;
}
Circle donut;            // 객체 생성
donut.radius = 1;        // 객체이름.멤버
double area = donut.getArea();`, 'donut 면적은 3.14\npizza 면적은 2826')}
<h3>생성자</h3>
<ul><li>객체가 생성되는 시점에 <b>자동 호출</b>되는 멤버 함수. 이름 = <b>클래스 이름</b></li>
<li>목적: 객체 초기화 (멤버 변수 값, 메모리 할당, 파일 열기, 네트워크 연결)</li>
<li><b>리턴 타입 없음 (void도 안 됨)</b> · 객체 생성 시 <b>오직 한 번</b> · 임의 호출 불가 · <b>중복 가능</b>(그중 하나만 실행) · 없으면 <b>기본 생성자</b> 자동 생성</li></ul>
${C(String.raw`Circle::Circle() { radius = 1; cout << "반지름 " << radius << " 원 생성" << endl; }
Circle::Circle(int r) { radius = r; cout << "반지름 " << radius << " 원 생성" << endl; }
Circle donut;        // Circle() 자동 호출
Circle pizza(30);    // Circle(int r) 자동 호출`, '반지름 1 원 생성\ndonut 면적은 3.14\n반지름 30 원 생성\npizza 면적은 2826')}
<h4>위임 생성자</h4>
${C(String.raw`Circle::Circle() : Circle(1) { }    // 위임 생성자 → 타겟 생성자에 초기화 위임
Circle::Circle(int r) {             // 타겟 생성자: 객체 초기화 전담
    radius = r;
    cout << "반지름 " << radius << " 원 생성" << endl;
}`)}
<h4>멤버 변수 초기화 3가지</h4>
${C(String.raw`Point::Point() { x = 0; y = 0; }               // (1) 생성자 코드에서
Point::Point() : x(0), y(0) { }                 // (2) 생성자 서두에 초깃값
Point::Point(int a, int b) : x(a), y(b) { }
class Point { int x=0, y=0; ... };              // (3) 선언부에서 직접

Point::Point() : Point(0, 0) { }   // 예제 3-5 위임
Point origin; Point target(10, 20);
origin.show(); target.show();`, '(0, 0)\n(10, 20)')}
<h4>기본 생성자</h4>
<ul><li>생성자가 <b>하나도 없을 때</b>만 컴파일러가 <code>Circle::Circle() { }</code> 자동 삽입 (디폴트 생성자, 매개변수 없음)</li>
<li>생성자가 <b>하나라도</b> 선언되어 있으면 자동 생성 안 함 → <code>Circle(int r);</code>만 있는데 <code>Circle donut;</code> → <b>컴파일 오류</b></li></ul>
<h3>소멸자</h3>
<ul><li>객체가 소멸되는 시점에 자동 호출 (오직 한 번, 임의 호출 불가). 목적: 마무리 작업 (동적 메모리 해제, 파일 저장 및 닫기, 네트워크 닫기)</li>
<li>이름 = 클래스 이름 앞에 <b>~</b>. <b>리턴 타입 없음, 매개변수 없음, 오직 하나(중복 불가)</b>. 없으면 기본 소멸자(아무것도 안 함)</li>
<li>객체는 <b>생성의 반대 순</b>으로 소멸</li></ul>
${C(String.raw`Circle::~Circle() { cout << "반지름 " << radius << " 원 소멸" << endl; }
int main() { Circle donut; Circle pizza(30); return 0; }`, '반지름 1 원 생성\n반지름 30 원 생성\n반지름 30 원 소멸\n반지름 1 원 소멸')}
`},
];
