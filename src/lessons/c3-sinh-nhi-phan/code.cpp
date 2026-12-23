// C3. Sinh dãy nhị phân: liệt kê theo thứ tự từ điển các dãy độ dài n không có hai số 1 liền nhau
#include <bits/stdc++.h>
using namespace std;

int n, total = 0;
string cur, out;

// đã điền xong cur[0..pos-1], giờ chọn cur[pos]
void gen(int pos) {
    if (pos == n) {
        out += cur + '\n';                                 // @in-day
        total++;
        return;
    }
    cur[pos] = '0';
    gen(pos + 1);                                          // @chon-0
    if (pos > 0 && cur[pos - 1] == '1') return;            // @cat
    cur[pos] = '1';
    gen(pos + 1);                                          // @chon-1
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NHIPHAN.INP", "r")) {
        freopen("NHIPHAN.INP", "r", stdin);
        freopen("NHIPHAN.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    cur.assign(n, '0');
    gen(0);
    cout << total << '\n' << out;                          // @in-kq
    return 0;
}
