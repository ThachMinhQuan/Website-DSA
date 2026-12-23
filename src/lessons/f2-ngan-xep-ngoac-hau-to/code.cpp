// F2. Kiểm tra dãy ngoặc ( ) [ ] { }: ngoặc mở đẩy vào ngăn xếp, ngoặc đóng phải khớp với đỉnh.
// Sai ở ngoặc đóng nào thì in vị trí đó; hết xâu mà còn ngoặc mở thì in n + 1; đúng thì in DUNG.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NGOAC.INP", "r")) {
        freopen("NGOAC.INP", "r", stdin);
        freopen("NGOAC.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    int n = s.size();
    // ngoặc mở tương ứng với mỗi ngoặc đóng
    auto openOf = [](char c) { return c == ')' ? '(' : c == ']' ? '[' : '{'; };
    vector<char> st;  // ngăn xếp các ngoặc mở chưa được đóng
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st.push_back(c);                                                         // @mo
        } else {
            if (st.empty() || st.back() != openOf(c)) { cout << i + 1 << '\n'; return 0; }  // @loi
            st.pop_back();                                                           // @khop
        }
    }
    if (!st.empty()) { cout << n + 1 << '\n'; return 0; }                            // @het
    cout << "DUNG" << '\n';                                                          // @in-kq
    return 0;
}
