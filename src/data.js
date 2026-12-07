// C/C++ 기말 (9~14주차) — 교안 문장 · 예제 · 실습(github) 위주
// k: 'code' = 직접 써서 채점(빈칸 · 실행 결과), 'say' = 설명(스스로 채점), 'mc' = 4지선다(보기 고정)
const R = String.raw;
const Q = [];
function add(c, g, k, q, a, o = {}) { Q.push({ c, g, k, q, a, ex: o.ex || '', ctx: o.ctx || '', alt: o.alt || [], opts: o.opts || null, src: o.src || '' }); }

/* ═════════════ 11장 문자와 문자열 (10주차) ═════════════ */
add('11','개념','code','문자 \'H\'는 1바이트에 저장된다. 문자열 "H"는 몇 바이트에 저장되나? (숫자만)','2',{ex:'문자열 끝에 널 문자 \'\\0\'이 붙어서 \'H\' + \'\\0\' = 2바이트'});
add('11','개념','code','C 언어에서 널 문자를 쓰는 표현은? (작은따옴표 포함)',R`'\0'`,{alt:[R`\0`],ex:'아스키 코드값 0'});
add('11','개념','code','널 문자의 아스키 코드값은?','0');
add('11','개념','say','널 문자의 두 가지 역할은? (교안)','① 문자열 종료 신호: 문자열의 끝을 나타내어 문자열이 올바르게 처리\n② 메모리 안전성: 문자열의 길이를 정확히 알 수 있어 버퍼 오버플로와 같은 메모리 관련 오류 방지');
add('11','개념','mc','문자열에 대한 설명으로 틀린 것은?','문자열 전용 자료형 string이 C 언어에 따로 있다',{opts:['문자열은 char형 배열로 처리한다','큰따옴표(" ")로 감싼다','문자열의 맨 끝에는 널 문자가 추가된다'],ex:'C에는 문자열의 공식적인 자료형이 별도로 존재하지 않음 → char형 배열'});
add('11','초기화','code','char str[] = "String"; 일 때 배열 str의 크기는? (숫자만)','7',{ex:'S t r i n g 6글자 + \'\\0\' = 7'});
add('11','초기화','code',R`빈칸: 문자 배열로 명시적 초기화
char str[7] = {'S','t','r','i','n','g', ___ };`,R`'\0'`,{alt:[R`\0`]});
add('11','초기화','code','빈칸: 빈 문자 배열 str에 "World"를 복사해서 초기화\nchar str[6];\n______________;',R`strcpy(str, "World");`,{ex:'strcpy는 널 문자까지 함께 복사 → "World"(5) + \\0 = 6칸 필요'});
add('11','초기화','say','char str[15] = "String literal"; 처럼 크기를 명시하고 문자열 리터럴로 초기화할 때 지켜야 할 조건은?','배열의 크기가 문자열의 길이보다 크거나 같아야 함 (널 문자 자리 포함)');
add('11','초기화','code',R`실행 결과 (예제 11-1 변형)
char str[12] = {'c',' ','l','a','n','g','u','a','g','e','!'};
printf("%s\n", str);`,'c language!',{ex:'크기 12에 11글자만 넣으면 나머지 칸은 0(널 문자)으로 채워져 정상 출력'});
add('11','포인터','mc','문자열 상수(문자열 리터럴)는 대부분의 C 컴파일러에서 어디에 저장되나?','읽기 전용 메모리 영역',{opts:['스택','힙(heap)','레지스터'],ex:'이 영역의 데이터를 변경하려고 하면 실행 시간 오류 발생'});
add('11','포인터','code',R`실행 결과 (예제 11-3)
char* pstr = "Today is a good day";
int length = 0;
while (pstr[length] != '\0') length++;
printf("문자열의 길이: %d\n", length);`,'문자열의 길이: 19',{alt:['19']});
add('11','포인터','code',R`실행 결과 (예제 11-3 변형)
char* pstr = "Hello C";
int length = 0;
while (pstr[length] != '\0') length++;
printf("%d\n", length);`,'7');
add('11','포인터','code',R`실행 결과 (예제 11-4)
char arys[] = "Today is a good day";
char* p;
p = arys;
printf("p: %s\n", p);`,'p: Today is a good day',{ex:'%s는 널 문자를 만날 때까지 문자열을 출력하는 형식 지정자'});
add('11','포인터','mc','char *string = "Hello"; 와 char array[] = "Array"; 에 대한 설명으로 옳은 것은? (표 11-1)','array는 스택에 있고 문자열 내용을 변경할 수 있다',{opts:['string이 가리키는 문자열 "Hello"는 직접 수정할 수 있다','array = "Other"; 처럼 배열이 다른 주소를 가리키게 바꿀 수 있다','string은 다른 문자열 리터럴을 가리키도록 변경할 수 없다'],ex:'string: 포인터 · 읽기 전용 영역 · 문자열 자체는 변경 불가 · 다른 주소로는 변경 가능\narray: 배열 · 스택 · 내용 변경 가능 · 배열명은 다른 주소로 변경 불가'});
add('11','포인터','say','표 11-1: char *string = "Hello" 와 char array[] = "Array" 의 유형 · 저장 위치 · 변경 가능성을 비교하라','유형: 포인터 / 배열\n저장 위치: 읽기 전용 메모리 영역 / 스택\n변경 가능성: 문자열 자체는 변경 불가 / 문자열 내용 변경 가능\n주의: 포인터를 바꾸면 원래 문자열에 다시 접근 불가 / 배열 크기는 선언 시 고정');
add('11','문자입출력','say','getchar()의 반환 유형이 int형인 주요 이유는?','EOF 표현: 파일의 끝(EOF) 값인 -1과 unsigned char 범위의 값을 안전하게 구별하기 위해');
add('11','문자입출력','mc','getchar() / putchar()에 대한 설명으로 틀린 것은?','getchar()는 입력한 문자를 버퍼 없이 즉시 반환한다',{opts:['getchar()는 표준입력(stdin)에서 문자 하나를 입력받는다','putchar()는 표준출력(stdout)으로 문자 하나를 출력한다','키보드로 입력한 문자는 입력 버퍼에 임시 저장된다'],ex:'즉시 반환 · 화면 표시 안 함은 _getch()'});
add('11','문자입출력','word','윈도우에서 getchar()에 EOF를 입력하는 키는?','Ctrl+Z',{alt:['ctrl+z','^Z','Ctrl + Z']});
add('11','문자입출력','say','_getch() 함수의 특징과 필요한 헤더 파일은?','사용자가 입력한 문자 코드를 즉시 반환, 입력된 문자가 화면에 표시되지 않아 비밀번호 입력 같은 은밀한 입력에 유용\n헤더: <conio.h>');
add('11','문자입출력','code','빈칸: 버퍼에 남아 있는 줄 바꿈 문자 처리 (예제 11-5)\nwhile ((ch = getchar()) != ____ && ch != EOF) { }',R`'\n'`,{alt:[R`\n`]});
add('11','문자처리','code','문자 처리 함수(isalpha, toupper 등)를 쓰려면 선언해야 하는 헤더 파일은?','#include <ctype.h>',{alt:['<ctype.h>','ctype.h']});
add('11','문자처리','code',R`실행 결과 (실습 11-7)
char ch = 'M';
printf("%s\n", isxdigit(ch) ? "예" : "아니요");`,'아니요',{ex:'16진수 숫자는 0~9, a~f, A~F. M은 아님',src:'week10/11-7.c'});
add('11','문자처리','code',R`실행 결과 (실습 11-7)
char ch = 'M';
printf("%s\n", isalnum(ch) ? "예" : "아니요");`,'예',{ex:'알파벳 또는 숫자 → M은 알파벳',src:'week10/11-7.c'});
add('11','문자처리','code',R`실행 결과 (실습 11-7)
char ch = 'M';
printf("%s\n", islower(ch) ? "예" : "아니요");`,'아니요',{src:'week10/11-7.c'});
add('11','문자처리','code',R`실행 결과 (실습 11-7)
char ch = 'M';
printf("%s\n", isprint(ch) ? "예" : "아니요");`,'예',{ex:'프린터블 문자 = 출력 가능한 모든 문자(알파벳, 숫자, 구두점, 공백)',src:'week10/11-7.c'});
add('11','문자처리','code',R`실행 결과 (11-7 변형: ch = 'a')
char ch = 'a';
printf("%s\n", isxdigit(ch) ? "예" : "아니요");`,'예',{ex:'a~f는 16진수 숫자'});
add('11','문자처리','code',R`실행 결과 (11-7 변형: ch = '7')
char ch = '7';
printf("%s %s\n", isalpha(ch) ? "예" : "아니요", isdigit(ch) ? "예" : "아니요");`,'아니요 예');
add('11','문자처리','code',R`실행 결과 (11-7 변형: ch = '!')
char ch = '!';
printf("%s\n", ispunct(ch) ? "예" : "아니요");`,'예',{ex:'구두점 문자 = 알파벳, 숫자, 공백이 아닌 프린터블 문자'});
add('11','문자처리','mc','iscntrl(ch)가 "예"가 되는 문자는?',R`'\n'`,{opts:[R`'M'`,R`' '`,R`'7'`],ex:'제어 문자(control character)에는 줄 바꿈, 탭 등이 포함'});
add('11','문자처리','code',R`실행 결과 (예제 11-8)
char ch = 'a';
printf("%c\n", toupper(ch));`,'A');
add('11','문자처리','code',R`실행 결과 (예제 11-8)
char ch = 'a';
printf("%c\n", tolower(toupper(ch)));`,'a');
add('11','문자처리','code',R`실행 결과 (예제 11-8)
char ch = 'a';
printf("%d\n", toascii(ch));`,'97');
add('11','문자처리','code',R`실행 결과 (11-8 변형)
char ch = 'B';
printf("%c %d\n", tolower(ch), toascii(ch));`,'b 66');
add('11','문자열입출력','mc','gets() / puts()에 대한 설명으로 틀린 것은?','puts()는 문자열 안의 % 형식 지정자를 해석한다',{opts:['gets()는 줄 바꿈 문자를 만날 때까지 읽는다','gets()는 끝의 줄 바꿈 문자 대신 널 문자를 추가한다','puts()는 출력 끝에 자동으로 줄 바꿈을 추가한다'],ex:'puts()는 형식 지정자를 해석하지 않아 % 문자가 있어도 문제없음'});
add('11','문자열입출력','code','빈칸: 표준입력에서 안전하게 한 줄 입력 (예제 11-10)\nchar str[100];\n____________________;',R`fgets(str, sizeof(str), stdin);`,{alt:[R`fgets(str, 100, stdin);`]});
add('11','문자열입출력','code','빈칸: fgets()가 함께 저장한 줄 바꿈 문자를 제거 (예제 11-10)\nstr[__________________] = 0;',R`strcspn(str, "\n")`);
add('11','문자열입출력','mc','fputs(str, stdout); 의 특징은?','자동으로 줄 바꿈 문자를 끝에 추가하지 않는다',{opts:['자동으로 줄 바꿈 문자를 끝에 추가한다','% 형식 지정자를 해석한다','널 문자까지 화면에 출력한다'],ex:'puts는 줄 바꿈 자동 추가, fputs는 안 함'});
add('11','문자열입출력','code','문자열 처리 함수(strlen, strcpy 등)가 정의된 헤더 파일은?','#include <string.h>',{alt:['<string.h>','string.h']});
add('11','문자열처리','code',R`char str1[] = "backspace";
int len = strlen(str1);
len의 값은?`,'9',{ex:'strlen은 널 문자를 제외한 문자의 개수'});
add('11','문자열처리','code',R`char str1[50];
char str2[] = "backspace";
strncpy(str1, str2, 3);   // (str1 끝에 '\0'을 넣었다고 할 때)
str1에 들어 있는 문자열은?`,'bac');
add('11','문자열처리','mc',R`int result = strcmp("Apple", "Banana"); 의 result는?`,'음수',{opts:['0','양수','4'],ex:'str1 < str2 (사전에서 먼저) → 음수, 같으면 0, 크면 양수'});
add('11','문자열처리','code',R`int result = strncmp("Apples", "Apple", 5);
result의 값은?`,'0',{ex:'첫 5글자가 같으므로 0'});
add('11','문자열처리','code',R`char str1[50] = "Hello, ";
char str2[] = "World!";
strcat(str1, str2);
str1의 내용은?`,'Hello, World!');
add('11','문자열처리','code',R`char str1[50] = "Hello, ";
char str2[] = "World!";
strncat(str1, str2, 3);
str1의 내용은?`,'Hello, Wor');
add('11','문자열처리','mc','strchr(str1, ch)가 문자 ch를 찾지 못했을 때 반환하는 값은?','NULL',{opts:['0번 인덱스','-1','str1 전체']});
add('11','문자열처리','mc','표 11-4에서 "문자열 str1에서 구분자 delimit에 따라 문자열을 토큰으로 분리"하는 함수는?','strtok',{opts:['strstr','strchr','strncat']});
add('11','실습11-12','code',R`실행 결과 (실습 11-12)
char str1[20] = "Back";
printf("str1의 길이: %d\n", strlen(str1));`,'str1의 길이: 4',{alt:['4'],src:'week10/11-12.c'});
add('11','실습11-12','code',R`실행 결과 (실습 11-12)
char str2[20] = "Space";
char str3[20];
int n = 3;
strncpy(str3, str2, n);
str3[n] = '\0';
printf("%s\n", str3);`,'Spa',{src:'week10/11-12.c'});
add('11','실습11-12','say',R`실습 11-12에서 strncpy(str3, str2, n); 다음에 str3[n] = '\0'; 을 쓰는 이유는?`,'strncpy는 n이 str2 길이보다 작으면 널 문자를 붙여 주지 않는다. 그래서 직접 n번째에 널 문자를 넣어 문자열을 끝내야 한다.');
add('11','실습11-12','mc',R`실습 11-12: strcmp("Back", "Space") 의 결과는?`,'음수 (-1)',{opts:['0','양수 (1)','4'],ex:'사전상 B가 S보다 먼저 → 음수 (교안 실행 결과 -1)'});
add('11','실습11-12','code',R`실행 결과 (실습 11-12)
char str1[20] = "Back";
char str2[20] = "Space";
strcat(str1, str2);
printf("%s\n", str1);`,'BackSpace',{src:'week10/11-12.c'});
add('11','실습11-12','code',R`실행 결과 (실습 11-12) — str3는 "Spa", str1은 "BackSpace"인 상태
strncat(str3, str1, 3);
printf("%s\n", str3);`,'SpaBac',{src:'week10/11-12.c'});
add('11','실습11-12','code',R`실행 결과 (실습 11-12) — str1은 "BackSpace"
char* ptr_ch = strchr(str1, 'p');
printf("%s\n", ptr_ch);`,'pace',{ex:'strchr은 처음 나타나는 위치의 포인터를 반환 → 거기서부터 끝까지 출력',src:'week10/11-12.c'});
add('11','실습11-12','code',R`실행 결과 (실습 11-12) — str1 "BackSpace", str2 "Space"
char* ptr_str = strstr(str1, str2);
printf("%s\n", ptr_str ? ptr_str : "찾을 수 없음");`,'Space',{src:'week10/11-12.c'});
add('11','실습11-12','code',R`실행 결과 (11-12 변형)
char str1[20] = "Hello";
printf("%s\n", strchr(str1, 'l'));`,'llo');
add('11','strtok','code',R`빈칸: 다음 토큰을 계속 꺼내기 (예제 11-13)
char* token = strtok(str, delim);
while (token != NULL) {
    printf("%s\n", token);
    token = strtok(______, delim);
}`,'NULL');
add('11','strtok','code',R`실행 결과 (예제 11-13) — 줄마다 하나씩
char str[] = "Hello, World! Welcome to C programming.";
const char delim[] = " ,.!";
(strtok로 분리해 한 줄씩 출력)`,'Hello\nWorld\nWelcome\nto\nC\nprogramming');
add('11','strtok','code',R`실행 결과 (11-13 변형) — 줄마다 하나씩
char str[] = "apple,banana;cherry kiwi";
const char delim[] = ",; ";
(strtok로 분리해 한 줄씩 출력)`,'apple\nbanana\ncherry\nkiwi');

/* ═════════════ 13장 구조체 · 공용체 · 열거형 (10~11주차) ═════════════ */
add('13','개념','word','확인문제: ( ⓐ )는 여러 가지 자료형의 변수들을 하나의 논리적 단위로 묶기 위한 것으로, ( ⓐ )에서 사용되는 각각의 변수는 ( ⓑ ) 또는 ( ⓒ )라고 부른다. → ⓐ, ⓑ, ⓒ','구조체, 필드, 멤버',{alt:['구조체 필드 멤버','구조체,멤버,필드']});
add('13','개념','mc','배열과 구조체의 차이로 옳은 것은?','배열은 같은 자료형의 집합, 구조체는 서로 다른 자료형의 집합',{opts:['배열은 서로 다른 자료형의 집합, 구조체는 같은 자료형의 집합','구조체는 기본 자료형이다','구조체에는 배열을 멤버로 넣을 수 없다'],ex:'구조체 = 사용자 정의 자료형, 파생 자료형'});
add('13','선언','code','구조체를 정의할 때 쓰는 키워드는?','struct');
add('13','선언','code',R`빈칸: Student 구조체 변수 student1 선언
struct Student { char name[50]; int id; float gradePoints; };
________________;`,'struct Student student1;');
add('13','선언','code',R`빈칸: 선언과 동시에 초기화 (이름 "Moon", id 20240001, 점수 88.5)
struct Student student2 = ____________________;`,R`{"Moon", 20240001, 88.5}`,{ex:'멤버를 정의한 순서대로 값을 할당해야 하며, 순서를 바꾸거나 누락 불가'});
add('13','선언','say','구조체 변수 초기화 { } 에서 값을 넣을 때 지킬 규칙은?','멤버를 정의한 순서대로 값을 할당해야 하며, 이 순서를 바꾸거나 누락 불가');
add('13','접근','code','구조체의 멤버에 직접 접근할 때 쓰는 연산자는?','.',{alt:['점','. 연산자','점 연산자']});
add('13','접근','code','구조체의 포인터를 통해 멤버에 접근할 때 쓰는 연산자는?','->',{alt:['화살표','-> 연산자']});
add('13','접근','code',R`빈칸: student1의 멤버 name에 "Moon" 저장
____________________;`,R`strcpy(student1.name, "Moon");`,{ex:'name은 배열이라 = 로 대입할 수 없어서 strcpy 사용'});
add('13','접근','code',R`빈칸: 포인터 ptr로 student1의 id에 20240001 저장
struct Student *ptr = &student1;
____________________;`,'ptr->id = 20240001;',{alt:['(*ptr).id = 20240001;']});
add('13','접근','say','확인문제 ① ( )은 구조체 인스턴스가 이미 생성되어 있을 때 점 연산자를 사용하여 구조체의 멤버에 직접 접근하는 것이다. ② ( )은 화살표 연산자를 사용하여 구조체의 포인터를 통해 멤버에 접근하는 것이다.','구조체의 멤버에 직접 접근, 구조체의 멤버에 포인터를 통해 접근',{alt:['직접 접근, 포인터를 통해 접근','직접접근 포인터접근']});
add('13','예제13-1','code',R`실행 결과 (예제 13-1)
student1.gradePoints = 95.5;
printf("점수: %.2f\n", student1.gradePoints);`,'점수: 95.50',{alt:['95.50'],src:'week10/13-1.c'});
add('13','예제13-2','say','예제 13-2에서 scanf로 숫자를 입력받은 뒤 rewind(stdin); 을 쓰는 이유는?','입력 버퍼에 남은 줄 바꿈 문자를 비워서 다음 fgets 입력이 건너뛰어지지 않게 하려고');
add('13','중첩','code',R`빈칸: Person p1의 생일 연도에 2024 저장
struct Date { int year; int month; int day; };
struct Person { char name[50]; struct Date birthdate; };
struct Person p1;
____________________;`,'p1.birthdate.year = 2024;');
add('13','중첩','code',R`빈칸: Employee의 address가 addr을 가리키게 하기 (예제 13-3)
struct Employee { char name[50]; struct Address *address; };
struct Employee emp;
struct Address addr;
____________________;`,'emp.address = &addr;',{src:'week10/13-3.c'});
add('13','중첩','code',R`빈칸: emp의 포인터 address가 가리키는 Address의 zipCode에 123456 저장
____________________;`,'emp.address->zipCode = 123456;',{src:'week10/13-3.c'});
add('13','중첩','code',R`빈칸: 직원 주소의 우편번호를 입력받기 (실습 13-3)
scanf("%d", ____________________);`,'&emp.address->zipCode',{src:'week10/13-3.c'});
add('13','중첩','code',R`실행 결과 (예제 13-4)
struct Person person;
strcpy(person.name, "Moon Seok Jae");
strcpy(person.address.street, "Seoul City");
strcpy(person.address.city, "Anytown");
person.address.zipCode = 12345;
printf("Address: %s, %s, %d\n", person.address.street, person.address.city, person.address.zipCode);`,'Address: Seoul City, Anytown, 12345');
add('13','중첩','mc','하나 더 알기: 중첩 구조체를 선언하는 방식 중 교안이 "선호하는 방식"은?','DATE, TIME을 각각 typedef struct로 따로 정의한 뒤 STAMP 안에서 DATE date; TIME time; 으로 쓴다',{opts:['STAMP 안에 struct { ... } DATE; 를 직접 중첩해서 쓴다','typedef 없이 struct만 쓴다','구조체 안에 구조체를 넣을 수 없으므로 배열로 쓴다']});
add('13','대입','say','같은 자료형의 구조체 변수끼리 대입(person2 = person1;)할 때 전체 복사 · 깊은 복사 · 얕은 복사의 뜻은?','전체 복사: 멤버를 하나씩이 아니라 구조체 전체를 한 번에 복사\n깊은 복사: int, float, char형 배열 등 기본 자료형 멤버는 깊은 복사\n얕은 복사: 포인터 멤버는 주소만 복사되고 가리키는 데이터는 복사되지 않음');
add('13','대입','mc','struct Person {char name[50]; int age;} person1, person2; 에서 person2 = person1; 의 결과는?','person2는 person1과 동일한 데이터를 가진다',{opts:['컴파일 오류가 난다','name 배열은 복사되지 않는다','person2와 person1이 같은 메모리를 공유한다']});
add('13','배열','code',R`빈칸: Person 구조체 5개짜리 배열 people 선언
____________________;`,'struct Person people[5];');
add('13','배열','code',R`빈칸: people 배열에서 인덱스 3인 요소에 이름 "Moon", 나이 21 저장
____________________;
____________________;`,[R`strcpy(people[3].name, "Moon");`,'people[3].age = 21;']);
add('13','배열','code',R`빈칸: 구조체 배열 people을 모두 0으로 초기화
struct Person people[5] = ______;`,'{0}',{alt:['{0};','{ 0 }']});
add('13','배열','word','확인문제: 일반적인 정보는 자료형이 같은 여러 개의 구조체 변수를 필요로 하므로 구조체를 ( )과 연계하여 사용할 수 있다.','배열');
add('13','배열','code',R`확인문제: PhoneNumber 구조체로 세 학생의 이름과 연락처를 저장할 구조체 배열 students를 선언하라
struct PhoneNumber { char name[50]; char number[15]; };`,'struct PhoneNumber students[3];');
add('13','배열','code',R`빈칸: i번째 사람의 이름 입력 (예제 13-5, 최대 49자)
scanf("%49s", ____________________);`,'people[i].name');
add('13','포인터','mc','구조체 포인터 p로 멤버 name에 접근하는 방법으로 맞는 것끼리 고르면? (11주차 과제 3번)\nㄱ. p->name  ㄴ. (*p).name  ㄷ. *p.name  ㄹ. p.name','ㄱ, ㄴ',{opts:['ㄱ, ㄷ','ㄴ, ㄷ','ㄱ, ㄴ, ㄷ, ㄹ'],ex:'*p.name 은 우선순위 때문에 *(p.name)'});
add('13','포인터','say','*p.name 과 *p->name 은 각각 무엇을 뜻하나? (교안)','*p.name: 구조체 p의 멤버 변수인 name이 가리키는 내용 (= *(p.name))\n*p->name: 연산자 우선순위에 의해 *(p->name)으로 해석');
add('13','포인터','code',R`실행 결과 (예제 13-6)
struct Person people = { "Moon", 25 };
struct Person* p;
p = &people;
printf("Name: %s\n", p->name);
printf("Age: %d\n", p->age);`,'Name: Moon\nAge: 25');
add('13','포인터','code',R`빈칸: Person 5명 분량 메모리 동적 할당 (예제 13-7)
struct Person* people;
people = ____________________;`,'(struct Person*)malloc(5 * sizeof(struct Person));');
add('13','포인터','code','빈칸: 예제 13-7에서 할당한 메모리 해제\n____________________;','free(people);');
add('13','포인터','code','malloc(), free()를 쓰려면 필요한 헤더 파일은?','#include <stdlib.h>',{alt:['<stdlib.h>','stdlib.h']});
add('13','포인터','say','구조체를 함수에 값으로 전달하는 대신 포인터로 전달하면 좋은 점 두 가지는?','① 메모리 사용을 줄임 (구조체 전체를 복사하지 않음)\n② 구조체의 내용을 함수 안에서 직접 수정 가능');
add('13','함수','mc',R`다음 코드의 실행 결과는? (예제 13-8 · 11주차 과제 1번)
void updateAge(struct Person p) { strcpy(p.name, "Yun"); p.age = 22; }
struct Person p1 = {"Moon", 25};
printPerson(p1); updateAge(p1); printPerson(p1);`,'Name: Moon, Age: 25 / Name: Moon, Age: 25',{opts:['Name: Moon, Age: 25 / Name: Yun, Age: 22','Name: Yun, Age: 22 / Name: Yun, Age: 22','컴파일 에러'],ex:'구조체를 값으로 넘기면 복사본이 넘어가서 함수 안에서 바꿔도 p1은 그대로'});
add('13','함수','mc','updateAge를 호출했을 때 p1 값이 실제로 바뀌게 하려면? (11주차 과제 2번)','void updateAge(struct Person* p) 로 바꾸고 p->age = 22; 로 쓴 다음 updateAge(&p1); 으로 호출한다',{opts:['함수는 그대로 두고 updateAge(&p1); 으로 호출한다','void updateAge(struct Person* p) 로 바꾸고 p.age = 22; 로 쓴다','void updateAge(struct Person* p) 로 바꾸고 updateAge(p1); 으로 호출한다']});
add('13','함수','code',R`실행 결과 (예제 13-9)
void updateAge(struct Person* p) { strcpy(p->name, "Yun"); p->age = 22; }
struct Person p1 = { "Moon", 25 };
printPerson(&p1);
updateAge(&p1);
printPerson(&p1);
(printPerson은 "Name: %s, Age: %d\n" 출력)`,'Name: Moon, Age: 25\nName: Yun, Age: 22');
add('13','함수','word','확인문제: 구조체를 함수의 ( )로 사용하는 방식은 함수가 복잡한 데이터 구조를 처리하거나 여러 데이터를 한 번에 전달할 때 유용하다.','인수',{alt:['인자']});
add('13','함수','say','확인문제: void updateAge(struct Person* p) 와 void updateAge(struct Person p) 를 간략히 설명하라','struct Person* p: 구조체의 주소(포인터)를 받음 → 함수 안에서 원본 구조체를 직접 변경 (-> 연산자 사용)\nstruct Person p: 구조체의 복사본을 받음(값에 의한 전달) → 함수 안에서 바꿔도 원본은 그대로');
add('13','함수','say','구조체를 함수의 인수나 반환값으로 쓸 때 적용되는 호출 방식과 그 영향은?','값에 의한 호출 → 구조체의 모든 값이 복사되어 전달 · 반환. 원본은 안 바뀌지만 구조체가 크면 메모리와 성능에 영향');
add('13','공용체','mc','공용체(union)에 대한 설명으로 틀린 것은? (11주차 과제 5번)','모든 멤버에 값을 동시에 저장해서 쓸 수 있다',{opts:['struct 대신 union 키워드로 선언한다','모든 멤버의 시작 주소가 같다','새로운 멤버에 값을 넣으면 전에 저장한 값이 덮어씌워진다'],ex:'공용체는 메모리를 같이 써서 한 번에 하나만 쓸 수 있다. 마지막에 넣은 값만 남는다'});
add('13','공용체','code','공용체를 선언할 때 struct 대신 쓰는 키워드는?','union');
add('13','공용체','word','확인문제: 공용체는 구조체와 비슷해 보이지만, ( )는 각 멤버가 자신의 고유한 메모리 공간을 가지는 반면 ( )는 모든 멤버가 동일한 메모리 위치를 공유한다는 것이 다르다.','구조체, 공용체',{alt:['구조체 공용체']});
add('13','공용체','code',R`실행 결과 (예제 13-10) — 세 줄
union UNDATA { short num; char chAry[2]; };
union UNDATA ud;
ud.num = 16706;
printf("Short: %hd\n", ud.num);
printf("Ch[0]: %c\n", ud.chAry[0]);
printf("Ch[1]: %c\n", ud.chAry[1]);`,'Short: 16706\nCh[0]: B\nCh[1]: A',{ex:'16706 = 0x4142. 같은 메모리를 바이트로 보면 0x42(B), 0x41(A)'});
add('13','공용체','code',R`실행 결과 (예제 13-11) — 세 줄
union Data { int i; float f; char str[20]; };
union Data data;
data.i = 10;              printf("data.i : %d\n", data.i);
data.f = 220.5;           printf("data.f : %f\n", data.f);
strcpy(data.str, "C Programming"); printf("data.str : %s\n", data.str);`,'data.i : 10\ndata.f : 220.500000\ndata.str : C Programming',{ex:'값을 넣자마자 출력해서 셋 다 정상. 마지막에 한꺼번에 출력하면 str만 유효'});
add('13','공용체','code',R`union Data { int i; float f; char str[20]; };
sizeof(union Data)의 값은?`,'20',{ex:'공용체 크기 = 가장 큰 멤버(char str[20]) 크기'});
add('13','공용체','mc',R`union Data data;  data.i = 10;  data.f = 220.5;
이 다음 data.i 의 값은?`,'10이 아닌 엉뚱한 값 (f에 덮어씌워짐)',{opts:['10','220','0'],ex:'공용체는 가장 최근에 저장된 멤버의 값만 유효'});
add('13','열거형','code','열거형을 정의할 때 쓰는 키워드는?','enum');
add('13','열거형','say','확인문제: 열거형은 ( )을 정의하는 데 사용되며 ... 열거형은 ( ) 키워드를 사용하여 정의한다.','열거형 상수들의 집합, enum',{alt:['상수들의 집합, enum','상수 집합 enum']});
add('13','열거형','code',R`실행 결과 (11주차 과제 4번)
enum TrafficLight { Red, Yellow, Green };
enum TrafficLight signal;
signal = Green;
printf("%d\n", signal);`,'2',{ex:'값을 안 정해 주면 0부터: Red=0, Yellow=1, Green=2'});
add('13','열거형','code',R`실행 결과 (예제 13-12)
signal = Green;
switch (signal) {
case Red: printf("Stop\n"); break;
case Yellow: printf("Caution\n"); break;
case Green: printf("Go\n"); break;
default: printf("Unknown signal\n"); break;
}`,'Go');
add('13','열거형','code',R`enum Day { Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday };
Wednesday의 값은?`,'3');
add('13','열거형','code',R`(변형) enum Level { LOW = 1, MID, HIGH = 10, MAX };
printf("%d %d\n", MID, MAX);`,'2 11',{ex:'값을 정하면 그다음부터 1씩 증가'});

/* ═════════════ 14장 파일 입출력 (12주차) ═════════════ */
add('14','개요','code','FILE 구조체가 정의된 헤더 파일은?','#include <stdio.h>',{alt:['<stdio.h>','stdio.h']});
add('14','개요','code','빈칸: 파일을 다루기 위한 포인터 변수 fp 선언\n______;','FILE *fp;',{alt:['FILE* fp;']});
add('14','개요','word','확인문제 ① ( ) 함수는 파일 시스템의 파일을 여는 데 사용된다. ② ( ) 함수는 파일 시스템의 열린 파일을 닫는 데 사용된다.','fopen(), fclose()',{alt:['fopen, fclose','fopen fclose']});
add('14','개요','say','파일을 처리하는 순서는?','파일 열기(fopen) → 읽기/쓰기 → 파일 닫기(fclose)');
add('14','개요','mc','fopen()으로 파일 열기에 실패했을 때 반환값은?','NULL',{opts:['EOF','0이 아닌 정수','-1']});
add('14','개요','say','fclose()가 하는 일 (교안)','열린 파일과 관련된 모든 버퍼를 정리하고 파일에 대한 접근을 종료, 시스템 리소스를 해제함으로써 데이터 손실을 방지');
add('14','모드','mc','"w" 모드에 대한 설명으로 옳은 것은? (표 14-1)','파일이 없으면 새로 만들고, 있으면 기존 내용을 모두 삭제하고 새로 시작한다',{opts:['파일이 없으면 NULL을 반환한다','파일이 있으면 기존 파일의 끝에 추가한다','읽기와 쓰기가 모두 가능하다']});
add('14','모드','mc','"a" 모드에 대한 설명으로 옳은 것은?','파일이 없으면 새로 만들고, 있으면 기존 파일의 끝에 추가한다 (읽기 불가)',{opts:['파일이 없으면 NULL을 반환한다','기존 내용을 지우고 새로 쓴다','이전 부분도 수정할 수 있다']});
add('14','모드','mc','"r+" 모드에 대한 설명으로 옳은 것은?','기존 파일을 읽기·쓰기 가능하게 연다. 파일이 없으면 NULL 반환',{opts:['무조건 새 파일을 만들어 읽기·쓰기 가능하게 연다','파일 끝에서부터 읽기·쓰기, 이전 부분은 쓰기 불가','쓰기 전용으로 연다']});
add('14','모드','code','읽기 전용으로 열며, 파일이 없으면 NULL을 반환하는 모드는?','r',{alt:['"r"']});
add('14','모드','code','무조건 새 파일을 생성하고 읽기 · 쓰기가 가능하도록 여는 모드는?','w+',{alt:['"w+"']});
add('14','모드','code','기존 파일의 끝에서부터 읽기 · 쓰기가 가능하고, 이전 부분은 쓰기 불가인 모드는?','a+',{alt:['"a+"']});
add('14','예제14-1','code',R`빈칸: example.txt 파일을 쓰기 모드로 열기 (예제 14-1)
FILE* filePtr;
char filename[] = "example.txt";
filePtr = ____________________;`,R`fopen(filename, "w");`,{src:'week12/14-1.c'});
add('14','예제14-1','code',R`빈칸: 파일에 "Hello, world!" 한 줄 쓰기 (예제 14-1)
____________________;`,R`fprintf(filePtr, "Hello, world!\n");`,{src:'week12/14-1.c'});
add('14','예제14-2','code',R`빈칸: 파일에서 최대 100글자를 buffer로 읽기, 성공했는지 검사 (예제 14-2)
if (____________________ != NULL) {`,'fgets(buffer, 100, filePtr)',{src:'week12/14-2.c'});
add('14','문자단위','word','텍스트 파일에서 문자 단위로 읽고 쓰는 두 함수는?','fgetc(), fputc()',{alt:['fgetc, fputc','fgetc fputc']});
add('14','문자단위','mc','fgetc() 함수의 반환에 대한 설명으로 옳은 것은?','1바이트씩 읽어 int형으로 반환하며, 오류나 파일 끝이면 EOF를 반환한다',{opts:['1바이트씩 읽어 char형으로 반환한다','파일 끝이면 NULL을 반환한다','읽은 문자 개수를 반환한다']});
add('14','문자단위','say','확인문제 ① fgetc() 함수는 파일 포인터 fp가 가리키는 대상 파일에서 ( )를 읽어 int형으로 반환한다. ② fputc() 함수는 ... 인수 ch로 전달된 ( )를 기록하고 ...','1바이트, 문자',{alt:['한 문자, 문자','문자, 문자','1바이트 문자']});
add('14','문자단위','code',R`빈칸: fp가 가리키는 파일에 문자 'H'를 기록
____________________;`,R`fputc('H', fp);`);
add('14','문자단위','code',R`실행 결과 (예제 14-3, 14-4) — oneletter.txt에 fputc('A'), fputc('B') 한 뒤 다시 읽음
ch1 = fgetc(file);
ch2 = fgetc(file);
printf("%c, %c\n", ch1, ch2);`,'A, B');
add('14','문자단위','code',R`빈칸: 두 문자를 모두 제대로 읽었는지 검사 (예제 14-4)
if (ch1 != ____ && ch2 != ____) {`,'EOF');
add('14','문자열단위','word','텍스트 파일에서 문자열 단위로 읽고 쓰는 두 함수는?','fgets(), fputs()',{alt:['fgets, fputs','fgets fputs']});
add('14','문자열단위','mc','그림 14-7: fgets(), fputs()의 동작으로 옳은 것은?','fgets는 \\n을 그대로 읽고 \\0을 자동 추가, fputs는 \\0을 제거하고 기록',{opts:['fgets는 \\n을 버리고 \\0을 추가한다','fputs는 \\0까지 파일에 기록한다','fgets는 \\0을 추가하지 않는다']});
add('14','문자열단위','mc',R`그림 14-8: 파일에 "Hello\nWorld\nGood Job\n"이 있을 때 fgets(str, 10, fp)를 4번 호출하면 4번째 결과는?`,'입력되지 않음 (fp가 EOF를 가리킴, NULL 반환)',{opts:['Good Job','Hello','빈 문자열 ""'],ex:'1번 Hello\\n, 2번 World\\n, 3번 Good Job\\n, 4번 EOF'});
add('14','문자열단위','code',R`실습 14-5 · 14-6: twostring.txt 에 아래처럼 쓴 뒤 fgets로 읽어 출력하면?
char str1[] = "C language";
char str2[] = "Text File!!!";
fprintf(file, "%s", str1);
fprintf(file, "%s", str2);`,'C languageText File!!!',{ex:'%s 사이에 공백 · 줄 바꿈이 없어서 붙어서 저장됨. (교안 예제는 str1이 "C language, "라서 C language, Text File!!!)',src:'week12/14-5.c'});
add('14','서식화','word','텍스트 파일에서 서식화된 단위로 읽고 쓰는 두 함수는?','fscanf(), fprintf()',{alt:['fscanf, fprintf','fscanf fprintf']});
add('14','서식화','mc','fscanf()와 fprintf()의 반환값으로 옳은 것은?','fscanf: 읽어 들인 항목 수, fprintf: 파일에 저장된 바이트 수',{opts:['fscanf: 읽은 바이트 수, fprintf: 저장한 항목 수','둘 다 성공하면 0','둘 다 파일 포인터']});
add('14','서식화','word','확인문제 ③ 텍스트 기반 파일에서 문자열 단위로 파일을 처리할 때는 ( ), ( ) 함수를 사용한다. ④ 서식화된 단위로 처리할 때는 ( ), ( ) 함수를 사용한다.','fgets, fputs, fscanf, fprintf',{alt:['fgets(), fputs(), fscanf(), fprintf()','fgets fputs fscanf fprintf']});
add('14','서식화','code',R`빈칸: 직원 ID 1, 나이 30을 한 줄로 기록 (예제 14-7)
____________________;`,R`fprintf(file, "%d %d\n", 1, 30);`);
add('14','서식화','code',R`빈칸: 파일 끝까지 ID와 나이를 읽기 (예제 14-8)
while (____________________ != EOF) {
    printf("직원 ID: %d, 나이: %d\n", id, age);
}`,R`fscanf(file, "%d %d", &id, &age)`);
add('14','성적프로그램','code',R`빈칸: 이름과 점수를 둘 다 읽은 동안 반복 (실습 student.c)
while (fscanf(fp, "%49s %d", s.name, &s.score) == ___) {`,'2',{src:'week12/student.c'});
add('14','성적프로그램','word',R`실습 student.c: Student.txt에 아래 학생이 있다. 합격 기준은 80점 이상.
Kim 90
Lee 75
Park 80
Choi 79
pass.txt에 들어가는 이름은? (순서대로, 띄어 쓰기)`,'Kim Park',{alt:['Kim, Park'],src:'week12/student.c'});
add('14','성적프로그램','code',R`빈칸: 80점 이상이면 pass.txt에 기록 (실습 student.c)
if (s.score >= 80) {
    ____________________;
}`,R`fprintf(pass, "%s %d\n", s.name, s.score);`,{src:'week12/student.c'});
add('14','성적프로그램','say','실습 student.c에서 세 파일 중 하나라도 열기에 실패했을 때 하는 일은?','오류 메시지를 출력하고, 성공적으로 열린 파일은 fclose로 닫은 뒤 return 1로 종료');
add('14','이진','mc','이진 파일 입출력에 쓰는 함수와 반환값으로 옳은 것은?','fread / fwrite, 실제로 읽은(기록한) 데이터 블록의 개수를 반환',{opts:['fgets / fputs, 읽은 바이트 수','fscanf / fprintf, 항목 수','fgetc / fputc, 문자']});
add('14','이진','code',R`빈칸: 구조체 배열 employees 3개를 이진 파일에 쓰기 (예제 14-9)
FILE* file = fopen("employees.bin", "wb");
____________________;`,'fwrite(employees, sizeof(Employee), 3, file);');
add('14','이진','code',R`빈칸: 이진 파일에서 구조체 3개 읽기 (예제 14-10)
FILE* file = fopen("employees.bin", "rb");
size_t result = ____________________;
if (result != 3) { ... }`,'fread(employees, sizeof(Employee), 3, file);');
add('14','이진','word','확인문제 1: 이진 모드에서의 읽기 전용, 쓰기 전용, 추가 전용 모드는?','rb, wb, ab',{alt:['rb wb ab']});
add('14','이진','word','확인문제 2: 이진 모드에서의 읽기/쓰기 모드는? (r+, w+, a+와 동일한 의미)','r+b, w+b, a+b',{alt:['rb+, wb+, ab+','r+b w+b a+b','rb+ wb+ ab+']});
add('14','이진','say','이진 파일의 단점 (교안 6가지)','가독성 부족, 플랫폼 의존성, 디버깅과 문제 해결의 어려움, 파일 형식의 복잡성, 데이터 손상의 위험, 보안의 위험');
add('14','이진','mc','이진 파일로 주로 저장하는 데이터가 아닌 것은?','사람이 읽는 메모 텍스트',{opts:['이미지 · 오디오','실행 파일','데이터베이스 · 객체 파일']});

/* ═════════════ 15장 전처리기 (12주차) ═════════════ */
add('15','개요','say','전처리기란? (교안)','컴파일 과정에서 소스 코드가 실제 컴파일되기 전에 실행되는 프로그램. 특정 명령문이나 지시문을 찾아 처리하며 보통 # 기호로 시작');
add('15','개요','word','확인문제 ① #define 지시자를 사용하여 코드 내에서 반복되는 값을 ( )로 정의하고 ... ② #include 지시자를 사용하여 ( )이나 다른 소스 파일의 내용을 현재 파일에 포함함으로써 ...','매크로, 헤더 파일',{alt:['매크로 헤더파일','매크로, 헤더파일']});
add('15','지시문','code','매크로를 정의하는 지시문은?','#define');
add('15','지시문','code','매크로 정의를 해제하는 지시문은?','#undef');
add('15','지시문','code','매크로가 정의되어 있지 않으면 코드를 컴파일하는 지시문은?','#ifndef');
add('15','지시문','code','컴파일 시 오류 메시지를 출력하는 지시문은?','#error');
add('15','지시문','code','코드의 현재 줄 번호와 파일명을 변경하는 지시문은?','#line');
add('15','지시문','code','컴파일러에 특별한 지시를 내리는 지시문은? (예: warning 4996 끄기)','#pragma',{alt:['#pragma warning(disable:4996)']});
add('15','매크로','code','빈칸: 상숫값 3.14159를 PI로 대체하는 매크로\n____________________','#define PI 3.14159');
add('15','매크로','say','매크로 함수의 장단점 (교안)','장점: 일반 함수보다 실행 속도가 조금 빠름, 매개변수와 반환값의 자료형 정의 불필요\n특징: 컴파일 전에 정의된 코드로 치환\n단점: 여러 곳에서 많이 사용되면 컴파일 속도 느려짐\n3~4행을 넘지 않는 간단한 함수 정의에 적합');
add('15','매크로','say','매크로 함수의 구성 3가지는?','함수명, 인자 리스트, 함수의 내용',{alt:['함수명 인자리스트 함수의내용']});
add('15','매크로','say','확인문제 ① ( )은 관례적으로 대문자로 작성하여 일반 함수와 구분하는 것이 좋다. ② ( )는 일반 함수의 형식 인자와 동일하나 자료형을 명시하지 않는다. ③ ( )는 #define 지시문으로 정의되는 매크로의 한 형태이다.','매크로 함수명, 매크로 함수의 인자, 매크로 함수',{alt:['매크로 이름, 인자, 매크로 함수','매크로 함수 이름, 매크로 인자, 매크로 함수']});
add('15','예제15-2','code',R`빈칸: 두 수 중 큰 값을 구하는 매크로 함수 (예제 15-2)
#define MAX(a,b) ____________________`,'(((a)>(b)) ? (a) : (b))',{alt:['((a)>(b)?(a):(b))','((a) > (b) ? (a) : (b))']});
add('15','예제15-2','code',R`빈칸: 제곱 매크로 (예제 15-2)
#define SQUARE(x) ____________________`,'((x) * (x))',{alt:['((x)*(x))']});
add('15','예제15-2','code',R`실행 결과 (예제 15-2) — x = 30, y = 20 입력
#define ADD(a,b) (a + b)
#define MUL(a,b) (a * b)
#define MAX(a,b) (((a)>(b)) ? (a) : (b))
printf("ADD(x, y) = %d\n", ADD(x, y));
printf("MUL(x, y) = %d\n", MUL(x, y));
printf("MAX(x, y) = %d\n", MAX(x, y));`,'ADD(x, y) = 50\nMUL(x, y) = 600\nMAX(x, y) = 30');
add('15','예제15-2','code',R`실행 결과 (15-2 변형) — x = -5, y = 3
#define ABS(x) (((x)>0) ? (x) : -(x))
#define SQUARE(x) ((x) * (x))
printf("ABS(x) = %d, SQUARE(x) = %d\n", ABS(x), SQUARE(x));`,'ABS(x) = 5, SQUARE(x) = 25');
add('15','예제15-2','code',R`(변형 · 괄호 함정) 실행 결과는?
#define SQ(x) x * x
printf("%d\n", SQ(2 + 3));`,'11',{ex:'텍스트 그대로 치환 → 2 + 3 * 2 + 3 = 11. 그래서 교안은 ((x) * (x))처럼 괄호를 씀'});
add('15','예제15-1','code',R`실행 결과 (예제 15-1) — 근무 시간 8 입력
#define MAX_RATE 5.4
#define MID_RATE 3.2
#define MIN_RATE 1.3
#define PAY_HOUR 9600
(40 초과: 40*PAY_HOUR*MID_RATE + (h-40)*PAY_HOUR*MAX_RATE
 20 초과: 20*PAY_HOUR*MIN_RATE + (h-20)*PAY_HOUR*MID_RATE
 그 외: h*PAY_HOUR*MIN_RATE)
printf("총급여는 %.2f원입니다.\n", totalPay);`,'총급여는 99840.00원입니다.',{alt:['99840.00','99840']});
add('15','예제15-1','code','예제 15-1에서 근무 시간 20 입력 시 총급여는? (숫자만, 소수 둘째 자리까지)','249600.00',{alt:['249600'],ex:'20 > 20 은 거짓 → 20 * 9600 * 1.3'});
add('15','예제15-1','code','(15-1 변형) 근무 시간 30 입력 시 총급여는? (숫자만, 소수 둘째 자리까지)','556800.00',{alt:['556800'],ex:'20*9600*1.3 + 10*9600*3.2 = 249600 + 307200'});
add('15','조건부','code',R`빈칸: 매크로 PRINT_CHARS가 정의되어 있을 때만 컴파일 (예제 15-3)
________ PRINT_CHARS
    printTwoChars(a, b);
#else
    printf("문자 출력 기능이 비활성화되어 있습니다.\n");
#endif`,'#ifdef');
add('15','조건부','code',R`실행 결과 (예제 15-3) — #define PRINT_CHARS 줄을 주석 처리하고 A B 입력
#ifdef PRINT_CHARS
    printTwoChars(a, b);
#else
    printf("문자 출력 기능이 비활성화되어 있습니다.\n");
#endif`,'문자 출력 기능이 비활성화되어 있습니다.');
add('15','조건부','code',R`실행 결과 (예제 15-4) — 15 입력
#define ENABLE_SQUARE_FUNCTION 1
#if ENABLE_SQUARE_FUNCTION
    printf("입력한 숫자의 제곱: %d\n", square(number));
#else
    printf("제곱 계산 기능이 비활성화되어 있습니다.\n");
#endif`,'입력한 숫자의 제곱: 225');
add('15','조건부','code',R`(15-4 변형) #define ENABLE_SQUARE_FUNCTION 0 으로 바꾸고 15 입력하면 마지막 줄 출력은?`,'제곱 계산 기능이 비활성화되어 있습니다.');
add('15','조건부','mc',R`#define PI 3.14159
#undef PI
printf("%f\n", PI);
의 결과는? (예제 15-5)`,'컴파일 오류',{opts:['3.141590','0.000000','실행 시간 오류'],ex:'#undef 이후 PI를 사용하면 컴파일러가 PI를 인식하지 못함'});
add('15','조건부','word','확인문제 1: #if 전처리 지시문을 사용하여 DEBUG가 10일 때만 \'C language\'가 출력되는 코드를 작성하라 (세 줄)',[ '#if DEBUG == 10',R`printf("C language\n");`,'#endif'],{ex:'줄마다 하나씩'});
add('15','조건부','word','확인문제 2: #if를 사용하여 DEBUG가 10이거나 20일 때만 \'C Compile\'이 출력되는 코드를 작성하라 (세 줄)',['#if DEBUG == 10 || DEBUG == 20',R`printf("C Compile\n");`,'#endif']);
add('15','조건부','say','조건부 컴파일 지시문의 주요 특징 3가지 (교안)','① 선택적 코드 포함: 특정 조건이 참일 때만 코드 블록을 컴파일 (디버깅, 플랫폼별 코드, 기능 활성화/비활성화)\n② 매크로 정의: #define한 매크로가 정의되어 있는지에 따라 코드 포함\n③ 코드의 가독성과 유지·보수성 향상');
add('15','내장매크로','word','확인문제: ( )는 컴파일러에 의해 자동으로 정의되는 특별한 매크로이다.','시스템 내장 매크로',{alt:['내장 매크로']});
add('15','내장매크로','code','현재 소스 파일명을 나타내는 시스템 내장 매크로는?','__FILE__');
add('15','내장매크로','code','현재 코드가 있는 행 번호를 나타내는 시스템 내장 매크로는?','__LINE__');
add('15','내장매크로','code','프로그램이 컴파일된 날짜를 문자열로 반환하는 내장 매크로는?','__DATE__');
add('15','내장매크로','say','확인문제 2: 시스템 내장 매크로의 종류를 나열하고 간략하게 설명하라','__DATE__: 컴파일된 날짜(문자열)\n__TIME__: 컴파일된 시간(문자열)\n__TIMESTAMP__: 컴파일된 정확한 날짜와 시간\n__FILE__: 현재 소스 파일명\n__LINE__: 현재 행 번호\n__STDC__: ANSI C 표준이면 정의됨');
add('15','내장매크로','code',R`(예제 15-6) 아래에서 두 번째 printf가 출력하는 __LINE__ 값은?
#line 1000 "seethis.c"          ← 이 줄 다음 줄이 1000번
    printf("Changed compile Information\n");
    printf("... line: %d ...\n",
        __FILE__, __LINE__, __DATE__, __TIME__);   ← 매크로가 있는 이 줄`,'1002',{ex:'교안 결과: Compile Information: seethis.c, line: 1002'});
add('15','분할','say','분할 컴파일의 구성 요소 3가지는?','헤더 파일(.h), 소스 파일(.c), 링커',{alt:['헤더파일 소스파일 링커','.h .c 링커']});
add('15','분할','code','빈칸: main.c에서 직접 만든 헤더 math_functions.h 포함\n____________________','#include "math_functions.h"');
add('15','분할','word','확인문제: ( )는 비주얼 스튜디오 2022에서 헤더 파일 생성 시 자동으로 생성되는 코드다. 헤더 파일이 프로그램 내에서 한 번만 포함되게 하기 위한 전처리 지시문이다.','#pragma once');
add('15','분할','code','빈칸: math_functions.h 헤더 가드 (세 줄 중 앞의 두 줄)\n____________________\n____________________\nint add(int a, int b);\nint subtract(int a, int b);\n#endif',['#ifndef MATH_FUNCTIONS_H','#define MATH_FUNCTIONS_H']);
add('15','분할','say','분할 컴파일에서 math_functions.h, math_functions.c, main.c에는 각각 무엇을 쓰나?','math_functions.h: 함수 선언\nmath_functions.c: 함수 정의\nmain.c: 프로그램 실행 부분\n→ 각각 컴파일한 오브젝트 파일들을 연결(링크)해 하나의 실행 파일 생성');

/* ═════════════ 13주차 배열 · 포인터 · 문자열 응용 (실습) ═════════════ */
add('w13','배열vs포인터','code',R`실행 결과 (실습 13-1) — 세 줄
int a[3] = {10, 20, 30};
int *p = a;
p++;
printf("p++ 이후 : %d\n", p[0]);
printf("a[0] = %d\n", a[0]);
p = a;
printf("p[0] = %d\n", p[0]);`,'p++ 이후 : 20\na[0] = 10\np[0] = 10',{src:'week13/13-1.c'});
add('w13','배열vs포인터','mc','실습 13-1에서 main 함수 안의 int a[3]; 에 a++; 를 하면?','오류 — 배열 이름은 변경 불가능',{opts:['a가 a[1]을 가리킨다','a[0]의 값이 1 증가한다','경고만 나고 실행된다']});
add('w13','배열vs포인터','mc','void test(int arr[], int *ptr) 함수 안에서 arr++; 를 하면?','가능 — 함수 매개변수 arr은 포인터',{opts:['오류 — 배열 이름은 변경 불가능','arr[0]이 1 증가한다','원본 배열 a의 시작 주소가 바뀐다']});
add('w13','배열vs포인터','code',R`실행 결과 (실습 13-1) — test(a, p); 호출, a = {10, 20, 30}
void test(int arr[], int *ptr) {
    arr++;
    ptr++;
    printf("arr++ 이후: %d\n", arr[0]);
    printf("ptr++ 이후: %d\n", ptr[0]);
}`,'arr++ 이후: 20\nptr++ 이후: 20',{src:'week13/13-1.c'});
add('w13','배열vs포인터','code',R`(실습 13-1) test(a, p); 를 호출한 뒤 main에서
printf("a[0] = %d\n", a[0]);
printf("p[0] = %d\n", p[0]);
의 결과는? (p = a 인 상태)`,'a[0] = 10\np[0] = 10',{ex:'함수 안의 arr++, ptr++는 복사된 매개변수만 바꿈 → main의 a, p는 그대로',src:'week13/13-1.c'});
add('w13','배열vs포인터','mc','13주차 교안 "배열변수 != 포인터"에서 char s[] (배열)와 char *t (포인터)에 대해 옳은 것은?','&s == s, &t != t',{opts:['&s != s, &t == t','&s == s, &t == t','&s != s, &t != t'],ex:'배열은 이름 자체가 시작 주소라 &s와 s가 같은 주소. 포인터 변수 t는 자기 자리(&t)와 가리키는 주소(t)가 다름'});
add('w13','포인터형','code',R`int nums[] = {1,2,3};
nums의 주소가 0x...f0c 일 때 nums + 1 의 주소 끝자리는? (16진수 한 글자, 교안)`,'0x...f10',{alt:['f10','10','0xf10'],ex:'int는 4바이트 → c(12) + 4 = 16 = 0x10'});
add('w13','포인터형','code',R`(변형) double d[3]; 의 주소가 100일 때 d + 1 의 주소는? (10진수)`,'108',{ex:'포인터형을 지정하는 이유: +1 하면 그 자료형 크기(double 8바이트)만큼 이동'});
add('w13','포인터형','say','포인터에 자료형(포인터형)을 지정하는 이유는? (13주차)','포인터 +1 연산 때 그 자료형의 크기만큼 이동하기 위해. 예: int 포인터 nums와 nums+1은 4바이트 차이');
add('w13','배열주소','code',R`실행 결과 (실습 13-3)
int test[] = {1, 2, 3, 4};
printf("test %i", 2[test]);`,'test 3',{ex:'test[2] == *(test + 2) == *(2 + test) == 2[test]',src:'week13/13-3.c'});
add('w13','배열주소','code','빈칸: test[2] == *(test + 2) == *(2 + test) == ______','2[test]');
add('w13','scanf','mc',R`char food[5];  scanf("%s", food);  에 "spaghetti"를 입력하면? (13주차)`,'버퍼 오버플로 → 세그멘테이션 장애 혹은 어보트 트랩 발생',{opts:['앞의 5글자만 저장된다','컴파일 오류가 난다','자동으로 배열이 커진다'],src:'week13/13-4.c'});
add('w13','fgets','code',R`char food[5];
fgets(food, sizeof(food), stdin);
에 "spaghetti"를 입력하면 food에 저장되는 문자열은?`,'spag',{ex:'fgets 버퍼 크기는 종료 문자(\\0)도 포함 → 4글자 + \\0'});
add('w13','fgets','mc','fgets(food, sizeof(food), stdin); 에서 food가 배열이 아니라 포인터 변수라면?','sizeof는 단지 포인터 크기를 반환한다',{opts:['sizeof가 가리키는 문자열 길이를 반환한다','컴파일 오류가 난다','sizeof가 0을 반환한다']});
add('w13','find_track','code',R`빈칸: tracks[i]에 search_for가 들어 있으면 출력 (실습 13-5)
for (i = 0; i < 5; i++) {
    if (____________________)
        printf("노래 %i: '%s'\n", i, tracks[i]);
}`,'strstr(tracks[i], search_for)',{src:'week13/13-5.c'});
add('w13','find_track','code',R`실행 결과 (실습 13-5) — search_for가 "Dork"일 때 (끝 글자 자르는 줄은 없다고 가정)
char tracks[][80] = {
 "I left my heart in Harvard Med school",
 "Newark, Newark - a wonderful town",
 "dancing with a Dork",
 "from here to maternity",
 "The girl from Iwo Jima",
};`,"노래 2: 'dancing with a Dork'",{src:'week13/13-5.c'});
add('w13','find_track','word',R`(실습 13-5) search_for가 "from"일 때 출력되는 노래 번호는? (작은 순서대로 띄어 쓰기)`,'3 4',{alt:['3, 4'],ex:'3번 "from here to maternity", 4번 "The girl from Iwo Jima"'});
add('w13','find_track','say',R`실습 13-5의 search_for[strlen(search_for) - 1] = '\0'; 은 원래 무엇을 하려는 줄이고, scanf("%79s")와 같이 쓰면 어떤 일이 생기나?`,'원래는 fgets가 넣은 줄 바꿈 문자(\\n)를 지우려는 줄. scanf("%79s")는 \\n을 저장하지 않으므로 이 줄이 마지막 글자를 지워 버린다 (town → tow).');
add('w13','reverse','code',R`실행 결과 (실습 print_reverse) — "hello" 입력
void print_reverse(char *s) {
    size_t len = strlen(s);
    char *t = s + len - 1;
    while (t >= s) {
        printf("%c", *t);
        t = t - 1;
    }
    puts("");
}`,'olleh',{src:'week13/print_reverse.c'});
add('w13','reverse','code',R`빈칸: 문자열의 마지막 글자를 가리키는 포인터 (print_reverse)
char *t = ____________________;`,'s + len - 1;',{alt:['s + strlen(s) - 1;'],src:'week13/print_reverse.c'});

/* ═════════════ 14주차 작은 도구 · 여러 파일 출력 (실습) ═════════════ */
add('w14','geo2json','code',R`빈칸: 쉼표로 구분된 위도, 경도, 정보를 읽어 3개 다 읽힌 동안 반복 (geo2json.c)
while (scanf(____________________, &latitude, &longitude, info) == 3) {`,R`"%f,%f,%79[^\n]"`,{alt:[R`"%f,%f,%79[^\r\n]"`],src:'week13/15-1.c'});
add('w14','geo2json','say',R`scanf 서식 %79[^\n] 의 뜻은?`,'줄 바꿈(\\n)이 아닌 문자를 최대 79개까지 읽어 문자열로 저장 (info[80]의 널 문자 자리 1칸 남김)');
add('w14','geo2json','say','geo2json.c에서 started 변수의 역할은?','첫 데이터 앞에는 쉼표를 찍지 않고, 두 번째 데이터부터 앞에 ",\\n"을 찍어 JSON 항목 사이를 쉼표로 구분하기 위해');
add('w14','geo2json2','word',R`geo2json2.c 필터 조건 빈칸 (버뮤다 삼각지대)
if ((latitude > 26) && (latitude < 34))
    if ((longitude > ___) && (longitude < ___))`,'-76, -64',{alt:['-76 -64']});
add('w14','geo2json2','mc','geo2json2.c를 통과(출력)하는 데이터는?','30.5,-70.2,Speed = 12',{opts:['42.3,-71.1,Speed = 21','30.5,-80.0,Speed = 15','25.0,-70.0,Speed = 9'],ex:'위도 26~34, 경도 -76~-64 사이만 출력'});
add('w14','파이프','code','교안 실행 예시: gpsdata.csv를 geo2json2로 거른 뒤 geo2json으로 JSON 변환해 output.json에 저장하는 명령은?','(./geo2json2 | ./geo2json) < gpsdata.csv > output.json',{alt:['(./geo2json2|./geo2json)<gpsdata.csv>output.json']});
add('w14','파이프','say','명령 (./geo2json2 | ./geo2json) < gpsdata.csv > output.json 에서 |, <, > 의 뜻은?','| (파이프): 앞 프로그램의 출력이 뒤 프로그램의 입력으로 전달됨\n<: gpsdata.csv를 표준입력으로\n>: 표준출력을 output.json 파일로 저장');
add('w14','파이프','say','작은 도구를 만드는 이유 (14주차 교안 5가지)','하나의 프로그램은 하나의 역할에 집중한다\n기존 프로그램을 수정하지 않고 기능을 확장할 수 있다\n각각의 프로그램을 독립적으로 테스트할 수 있다\n작은 프로그램을 재사용하고 조합할 수 있다\n파이프를 이용하여 프로그램 간 데이터를 전달할 수 있다');
add('w14','categorize','code','./categorize UFO aliens.csv Elvis elvises.csv the_rest.csv 를 실행하면 argc는?','6',{src:'week14/categorize.c'});
add('w14','categorize','code','./categorize UFO aliens.csv Elvis elvises.csv the_rest.csv 에서 args[3]은?','Elvis',{src:'week14/categorize.c'});
add('w14','categorize','code','./categorize UFO aliens.csv Elvis elvises.csv the_rest.csv 에서 args[0]은?','./categorize');
add('w14','categorize','code',R`빈칸: 인수가 5개가 아니면 오류 메시지를 표준 오류로 출력 (categorize.c)
if (argc != 6) {
    ____________________;
    return 1;
}`,R`fprintf(stderr, "You need to give 5 arguments\n");`,{src:'week14/categorize.c'});
add('w14','categorize','code',R`빈칸: 두 번째 출력 파일(args[4])을 쓰기 모드로 열기
FILE* file2 = ____________________;`,R`fopen(args[4], "w");`,{src:'week14/categorize.c'});
add('w14','categorize','code',R`빈칸: 파일 in에서 한 줄씩(최대 79자) line으로 읽기 (categorize.c)
while (____________________ == 1) {`,R`fscanf(in, "%79[^\n]\n", line)`,{src:'week14/categorize.c'});
add('w14','categorize','code',R`(categorize.c) 실행: ./categorize UFO aliens.csv Elvis elvises.csv the_rest.csv
"30.1,-70.3,Strange UFO lights" 한 줄은 어느 파일에 저장되나?`,'aliens.csv',{ex:'strstr(line, args[1]="UFO") 참 → file1 = args[2]'});
add('w14','categorize','code',R`(categorize.c) 실행: ./categorize UFO aliens.csv Elvis elvises.csv the_rest.csv
"29.0,-71.2,Speed = 15" 한 줄은 어느 파일에 저장되나?`,'the_rest.csv',{ex:'UFO도 Elvis도 없음 → else → file3 = args[5]'});

/* ═════════════ C++ 기초 · 클래스와 객체 (14주차 · 명품C++ 3장) ═════════════ */
add('cpp','기초','code','C++에서 cout을 쓰기 위해 포함하는 헤더는?','#include <iostream>',{alt:['<iostream>','iostream']});
add('cpp','기초','code','std:: 를 매번 쓰지 않으려면 쓰는 문장은?','using namespace std;');
add('cpp','기초','code','빈칸: 표준 출력으로 "Hello C++"를 출력하고 줄 바꿈 (std 생략 전)\n____________________;',R`std::cout << "Hello C++" << std::endl;`,{alt:[R`cout << "Hello C++" << endl;`]});
add('cpp','기초','code','testcpp.cpp를 g++로 컴파일해 testcpp 실행 파일을 만들고 바로 실행하는 명령 (교안)','g++ -o testcpp testcpp.cpp && ./testcpp',{alt:['g++ testcpp.cpp -o testcpp && ./testcpp']});
add('cpp','기초','code',R`실행 결과 (14주차 testcpp1.cpp)
namespace A { void print() { std::cout << "A의 함수"; } }
namespace B { void print() { std::cout << "B의 함수"; } }
int main() { A::print(); B::print(); return 0; }`,'A의 함수B의 함수',{ex:'줄 바꿈이 없어서 붙어서 출력'});
add('cpp','기초','code',R`실행 결과 (14주차 testcpp.cpp) — 줄마다
cout << "Hello\n";
cout << "Hello C++\n" << "Hello world\n";`,'Hello\nHello C++\nHello world',{src:'week14/testcpp.cpp'});
add('cpp','객체','word','객체의 본질적인 특성으로, 객체를 캡슐로 싸서 그 내부를 보호하고 볼 수 없게 하는 것은?','캡슐화',{alt:['캡슐화(encapsulation)','encapsulation']});
add('cpp','객체','say','캡슐화의 목적은?','객체 내 데이터에 대한 보안, 보호, 외부 접근 제한');
add('cpp','객체','mc','C++ 객체에 대한 설명으로 틀린 것은?','클래스는 객체이자 실체(instance)이다',{opts:['객체는 상태(state)와 행동(behavior)으로 구성된다','객체는 멤버 변수와 멤버 함수로 구성된다','하나의 클래스 틀에서 여러 객체를 생성할 수 있다'],ex:'클래스는 객체를 만들어내기 위한 설계도, 틀 — 객체도 실체도 아님'});
add('cpp','클래스','mc','클래스 선언부에 대한 설명으로 틀린 것은? (명품C++ 교안)','접근 지정자를 생략하면 디폴트는 public이다',{opts:['class 키워드를 이용하여 선언한다','멤버 함수는 원형(prototype) 형태로 선언한다','클래스 선언은 세미콜론(;)으로 끝난다'],ex:'디폴트는 private'});
add('cpp','클래스','word','클래스 멤버의 접근 지정자 3가지는?','private, public, protected',{alt:['public, private, protected','private public protected']});
add('cpp','클래스','code',R`빈칸: Circle 클래스 구현부에서 getArea 정의
double ____________________() {
    return 3.14*radius*radius;
}`,'Circle::getArea');
add('cpp','클래스','word','Circle::getArea 에서 :: 의 이름은?','범위 지정 연산자',{alt:['범위지정연산자','스코프 연산자']});
add('cpp','클래스','say','클래스를 선언부와 구현부로 분리하는 이유는?','클래스를 다른 파일에서 활용하기 위함');
add('cpp','클래스','code',R`실행 결과 (예제 3-1)
Circle donut;
donut.radius = 1;
cout << "donut 면적은 " << donut.getArea() << endl;
Circle pizza;
pizza.radius = 30;
cout << "pizza 면적은 " << pizza.getArea() << endl;`,'donut 면적은 3.14\npizza 면적은 2826');
add('cpp','클래스','code',R`예제 3-2: 사각형 rect.width = 3; rect.height = 5; 일 때
cout << "사각형의 면적은 " << rect.getArea() << endl; 의 출력은?`,'사각형의 면적은 15');
add('cpp','클래스','code',R`빈칸: Rectangle 클래스 구현부 (예제 3-2)
int Rectangle::getArea() {
    ____________________;
}`,'return width*height;',{alt:['return width * height;']});
add('cpp','생성자','mc','생성자에 대한 설명으로 틀린 것은?','생성자의 리턴 타입은 void로 선언한다',{opts:['생성자 이름은 반드시 클래스 이름과 동일하다','객체 생성 시 오직 한 번 자동으로 호출된다','한 클래스에 생성자를 여러 개 중복할 수 있다'],ex:'리턴 타입 없음. void 타입도 안 됨'});
add('cpp','생성자','say','생성자의 목적과 특징 (교안)','목적: 객체가 생성될 때 필요한 초기화 (멤버 변수 값 초기화, 메모리 할당, 파일 열기, 네트워크 연결 등)\n특징: 이름이 클래스 이름과 동일, 리턴 타입 없음(void도 안 됨), 객체 생성 시 오직 한 번 자동 호출(임의로 호출 불가), 중복 가능, 선언하지 않으면 기본 생성자 자동 생성');
add('cpp','생성자','code',R`실행 결과 (예제 3-3 · 실습 class.cpp) — 네 줄
Circle::Circle() { radius = 1; cout << "반지름 " << radius << " 원 생성" << endl; }
Circle::Circle(int r) { radius = r; cout << "반지름 " << radius << " 원 생성" << endl; }
int main() {
    Circle donut;
    cout << "donut 면적은 " << donut.getArea() << endl;
    Circle pizza(30);
    cout << "pizza 면적은 " << pizza.getArea() << endl;
}`,'반지름 1 원 생성\ndonut 면적은 3.14\n반지름 30 원 생성\npizza 면적은 2826',{src:'week14/class.cpp'});
add('cpp','생성자','code',R`(변형) Circle cookie(10); cout << cookie.getArea() << endl; 의 출력 두 줄은?`,'반지름 10 원 생성\n314');
add('cpp','생성자','code','빈칸: 매개변수 없는 생성자가 타겟 생성자 Circle(int r)에 초기화를 위임 (예제 3-4)\nCircle::Circle() ____________ { }',': Circle(1)',{ex:'위임 생성자'});
add('cpp','생성자','say','위임 생성자와 타겟 생성자란?','타겟 생성자: 객체 초기화를 전담하는 생성자\n위임 생성자: 타겟 생성자를 호출하는 생성자, 객체 초기화를 타겟 생성자에 위임\n→ 여러 생성자에 중복 작성된 코드를 간소화');
add('cpp','생성자','code','빈칸: 생성자 서두에 초깃값으로 x, y를 0으로 초기화\nPoint::Point() ____________ { }',': x(0), y(0)');
add('cpp','생성자','say','멤버 변수를 초기화하는 세 가지 방법 (Point 예)','(1) 생성자 코드에서 초기화: Point::Point() { x = 0; y = 0; }\n(2) 생성자 서두에 초깃값으로: Point::Point() : x(0), y(0) { }\n(3) 클래스 선언부에서 직접: class Point { int x=0, y=0; ... };');
add('cpp','생성자','code',R`실행 결과 (예제 3-5)
Point::Point() : Point(0, 0) { }
Point::Point(int a, int b) : x(a), y(b) { }
void show() { cout << "(" << x << ", " << y << ")" << endl; }
Point origin;  Point target(10, 20);
origin.show();  target.show();`,'(0, 0)\n(10, 20)');
add('cpp','생성자','mc',R`class Circle { public: int radius; double getArea(); Circle(int r); };
int main() { Circle pizza(30); Circle donut; }  의 결과는?`,'Circle donut; 에서 컴파일 오류 — 기본 생성자 없음',{opts:['정상 실행, donut.radius는 0','정상 실행, donut.radius는 1','Circle pizza(30); 에서 컴파일 오류'],ex:'생성자가 하나라도 선언되어 있으면 컴파일러는 기본 생성자를 자동 생성하지 않음'});
add('cpp','생성자','say','기본 생성자란? 언제 자동으로 생성되나?','클래스에 생성자가 하나도 선언되어 있지 않은 경우 컴파일러가 대신 삽입해 주는 매개변수 없는 생성자 (디폴트 생성자). 생성자가 하나라도 있으면 자동 생성 안 됨');
add('cpp','생성자','word',R`예제 3-6: Rectangle rect1; Rectangle rect2(3, 5); Rectangle rect3(3);
(rect1은 1×1, rect3(3)은 한 변 3인 정사각형) isSquare()가 참인 객체는? (띄어 쓰기)`,'rect1 rect3',{alt:['rect1, rect3']});
add('cpp','소멸자','mc','소멸자에 대한 설명으로 틀린 것은?','소멸자는 매개변수를 받아 여러 개 중복할 수 있다',{opts:['이름은 클래스 이름 앞에 ~를 붙인다','리턴 타입이 없고 어떤 값도 리턴하면 안 된다','선언하지 않으면 기본 소멸자가 자동 생성된다'],ex:'소멸자는 매개변수 없는 함수, 한 클래스에 오직 한 개'});
add('cpp','소멸자','code','Circle 클래스의 소멸자 구현부 첫 줄은? (중괄호 앞까지)','Circle::~Circle()');
add('cpp','소멸자','code',R`실행 결과 (예제 3-7) — 네 줄
Circle::Circle() { radius = 1; cout << "반지름 " << radius << " 원 생성" << endl; }
Circle::Circle(int r) { radius = r; cout << "반지름 " << radius << " 원 생성" << endl; }
Circle::~Circle() { cout << "반지름 " << radius << " 원 소멸" << endl; }
int main() { Circle donut; Circle pizza(30); return 0; }`,'반지름 1 원 생성\n반지름 30 원 생성\n반지름 30 원 소멸\n반지름 1 원 소멸',{ex:'객체는 생성의 반대 순으로 소멸'});
add('cpp','소멸자','say','소멸자의 목적은?','객체가 사라질 때 마무리 작업: 실행 도중 동적으로 할당받은 메모리 해제, 파일 저장 및 닫기, 네트워크 닫기 등');
