import React from "react";
import styles from "./termsAndCond.module.css";

const TermsAndConditions = () => {
  return (
    <div className={styles["terms-container"]}>
      <h1 className={styles.heading}>Terms and Conditions</h1>
      <p className={styles.subHeading}>Last updated: 21 September 2025</p>

      <h2 className={styles.sectionTitle}>1. Acceptance of Terms</h2>
      <p className={styles.text}>
        By creating an account or using MovieStuff (“the Platform”), you agree
        to these Terms and Conditions (“Terms”). If you do not agree, please do
        not use the Platform.
      </p>

      <h2 className={styles.sectionTitle}>2. Eligibility</h2>
      <p className={styles.text}>
        You must be at least 13 years old to use the Platform. If you are under
        18, you must have parental or guardian permission.
      </p>

      <h2 className={styles.sectionTitle}>3. User Accounts</h2>
      <p className={styles.text}>
        • You are responsible for maintaining the confidentiality of your login
        information.
        <br />• You agree not to share your account or impersonate another
        person.
        <br />• We may suspend or terminate accounts that violate these Terms.
      </p>

      <h2 className={styles.sectionTitle}>4. Content You Post</h2>
      <p className={styles.text}>
        • You may post reviews, ratings, comments, and related content (“User
        Content”).
        <br />• You retain ownership of your User Content but grant MovieStuff a
        worldwide, royalty-free, sublicensable license to display, distribute,
        and promote it within the Platform.
        <br />• You must not post unlawful, harmful, or infringing content.
      </p>

      <h2 className={styles.sectionTitle}>5. Prohibited Conduct</h2>
      <p className={styles.text}>
        You agree not to:
        <br />• Use the Platform for unlawful purposes.
        <br />• Harass, abuse, or threaten others.
        <br />• Post spam, misleading, or malicious content.
        <br />• Attempt to hack, disrupt, or reverse-engineer the Platform.
      </p>

      <h2 className={styles.sectionTitle}>6. Intellectual Property</h2>
      <p className={styles.text}>
        All rights to the Platform, including design, software, and branding,
        belong to MovieStuff or its licensors. Unauthorized use is prohibited.
      </p>

      <h2 className={styles.sectionTitle}>7. Disclaimer of Warranties</h2>
      <p className={styles.text}>
        The Platform is provided “as is” without warranties of any kind. We do
        not guarantee uninterrupted or error-free service.
      </p>

      <h2 className={styles.sectionTitle}>8. Limitation of Liability</h2>
      <p className={styles.text}>
        To the maximum extent permitted by law:
        <br />• Our liability is limited to the greater of (a) the amount you
        paid to use the Platform in the past 12 months, or (b) $100 USD.
        <br />• We are not liable for indirect, incidental, or consequential
        damages.
      </p>

      <h2 className={styles.sectionTitle}>9. Time Limit on Claims</h2>
      <p className={styles.text}>
        Any claim arising from your use of the Platform must be filed within one
        (1) year of the event giving rise to the claim. After that, the claim is
        permanently barred.
      </p>

      <h2 className={styles.sectionTitle}>10. Dispute Resolution</h2>
      <p className={styles.text}>
        • First, we encourage informal negotiations to resolve disputes.
        <br />• If unresolved, disputes will be settled by binding arbitration,
        not court litigation, except where prohibited by law.
        <br />• You waive the right to participate in class actions against
        MovieStuff.
      </p>

      <h2 className={styles.sectionTitle}>11. Termination</h2>
      <p className={styles.text}>
        We may suspend or terminate your access if you violate these Terms. You
        may also close your account at any time.
      </p>

      <h2 className={styles.sectionTitle}>12. Compliance with Laws</h2>
      <p className={styles.text}>
        You agree to comply with applicable laws, including data protection and
        intellectual property laws. The Platform does not require compliance
        with industry-specific regulations (e.g., HIPAA, PCI DSS) as it is not
        intended for regulated industries.
      </p>

      <h2 className={styles.sectionTitle}>13. Governing Law</h2>
      <p className={styles.text}>
        These Terms are governed by the laws of [Your Country/Region], without
        regard to conflicts of law.
      </p>

      <h2 className={styles.sectionTitle}>14. Changes to Terms</h2>
      <p className={styles.text}>
        We may update these Terms from time to time. Continued use of the
        Platform after changes means you accept the new Terms.
      </p>

      {/* <h2 className={styles.sectionTitle}>15. Contact Us</h2>
      <p className={styles.text}>
        If you have questions, contact us at:
        <br />
        📧 support@moviestuff.co
      </p> */}
    </div>
  );
};

export default TermsAndConditions;
