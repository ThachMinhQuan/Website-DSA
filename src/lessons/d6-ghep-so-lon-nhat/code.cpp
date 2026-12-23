// D6. Ghép số lớn nhất: x đứng trước y khi xâu x+y lớn hơn y+x
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GHEPSO.INP", "r")) {
        freopen("GHEPSO.INP", "r", stdin);
        freopen("GHEPSO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<string> a(n);  // đọc dạng xâu: chỉ cần ghép, không cần tính
    for (auto& s : a) cin >> s;
    sort(a.begin(), a.end(), [](const string& x, const string& y) {
        return x + y > y + x;                                  // @so-sanh
    });
    if (a[0] == "0") {  // số lớn nhất đứng đầu là 0 thì mọi số đều là 0
        cout << "0\n";                                         // @toan-0
        return 0;
    }
    string res;
    for (auto& s : a) res += s;                                // @ghep
    cout << res << '\n';                                       // @in-kq
    return 0;
}
