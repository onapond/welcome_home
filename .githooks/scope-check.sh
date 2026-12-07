# 작업자 브랜치(content/…)의 범위 — .github/workflows/scope.yml 과 같은 규칙.
# pre-commit · pre-push 가 불러 쓴다(훅 이름이 아니라 git이 직접 실행하지 않는다).

# $1 = 파일 목록(한 줄에 하나). 범위 밖 경로만 출력한다. grep 자체가 실패하면 0이 아닌 값.
scope_outside() {
  printf '%s\n' "$1" | grep -vE '^(content/|public/images/|public/bulletins/|$)' || [ $? -eq 1 ]
}
