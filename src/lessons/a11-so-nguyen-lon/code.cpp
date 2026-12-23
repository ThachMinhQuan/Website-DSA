// A11. Số nguyên lớn lưu bằng xâu chữ số: cộng, trừ, nhân, chia cho số nhỏ
#include <bits/stdc++.h>
using namespace std;

// Mọi hàm nhận xâu không dấu, không có chữ số 0 thừa ở đầu (trừ chính số "0")

string add(const string& a, const string& b) {
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {                     // @cong-vong
        int s = carry + (i >= 0 ? a[i--] - '0' : 0) + (j >= 0 ? b[j--] - '0' : 0);  // @cong-tinh
        res.push_back('0' + s % 10);                         // @cong-ghi
        carry = s / 10;                                      // @cong-nho
    }
    reverse(res.begin(), res.end());                         // @cong-dao
    return res;
}

bool lessThan(const string& a, const string& b) {
    if (a.size() != b.size()) return a.size() < b.size();   // @so-sanh
    return a < b;
}

// Yêu cầu a >= b
string sub(const string& a, const string& b) {
    string res;
    int j = (int)b.size() - 1, borrow = 0;
    for (int i = (int)a.size() - 1; i >= 0; i--) {           // @tru-vong
        int d = (a[i] - '0') - borrow - (j >= 0 ? b[j--] - '0' : 0);  // @tru-tinh
        borrow = d < 0 ? 1 : 0;                              // @tru-muon
        res.push_back('0' + d + 10 * borrow);                // @tru-ghi
    }
    while (res.size() > 1 && res.back() == '0') res.pop_back();  // @tru-xoa0
    reverse(res.begin(), res.end());
    return res;
}

string mul(const string& a, const string& b) {
    int n = a.size(), m = b.size();
    vector<long long> c(n + m, 0);  // c[k]: tổng các tích ở hàng 10^k, chưa xử lý nhớ
    for (int i = 0; i < n; i++)                              // @nhan-vong
        for (int j = 0; j < m; j++)
            c[i + j] += (a[n - 1 - i] - '0') * (b[m - 1 - j] - '0');  // @nhan-cong
    for (int k = 0; k + 1 < n + m; k++) {                    // @nhan-nho
        c[k + 1] += c[k] / 10;
        c[k] %= 10;
    }
    string res;
    for (int k = n + m - 1; k >= 0; k--) res.push_back('0' + c[k]);
    size_t p = res.find_first_not_of('0');                   // @nhan-xoa0
    return p == string::npos ? "0" : res.substr(p);
}

// b <= 10^9: số dư r < b nên r * 10 + 9 < 10^10 vừa long long
pair<string, long long> divSmall(const string& a, long long b) {
    string q;
    long long r = 0;
    for (char ch : a) {                                      // @chia-vong
        r = r * 10 + (ch - '0');                             // @chia-ha
        q.push_back('0' + r / b);                            // @chia-thuong
        r %= b;                                              // @chia-du
    }
    size_t p = q.find_first_not_of('0');                     // @chia-xoa0
    return {p == string::npos ? "0" : q.substr(p), r};
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SOLON.INP", "r")) {
        freopen("SOLON.INP", "r", stdin);
        freopen("SOLON.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        string a, op, b;
        cin >> a >> op >> b;
        if (op == "+") cout << add(a, b);
        else if (op == "-") {
            if (lessThan(a, b)) cout << '-' << sub(b, a);    // @main-tru
            else cout << sub(a, b);
        } else if (op == "*") cout << mul(a, b);
        else {
            auto [quot, rem] = divSmall(a, stoll(b));
            cout << quot << ' ' << rem;
        }
        cout << '\n';
    }
    return 0;
}
